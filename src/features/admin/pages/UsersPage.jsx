import { useEffect, useMemo, useState } from "react";

import PageHeader from "../components/PageHeader";
import UsersTable from "../components/UsersTable";
import Pagination from "../components/Pagination";
import UserActionsModal from "../components/UserActionsModal";
import ConfirmationDialog from "../components/ConfirmationDialog";

import { useUsers } from "../hooks/useUsers";
import { useUpdateUserStatus } from "../hooks/useUpdateUserStatus";
import { useUpdateUserRole } from "../hooks/useUpdateUserRole";

import { getApiErrorMessage } from "../../../utils/apiError";

export default function UsersPage() {
	const [dialog, setDialog] = useState(null);
	const [selectedUser, setSelectedUser] = useState(null);
	const [selectedAction, setSelectedAction] = useState("");
	const [search, setSearch] = useState("");
	const [filter, setFilter] = useState("all");
	const [currentPage, setCurrentPage] = useState(1);
	const [newRole, setNewRole] = useState("");
	const [errorMessage, setErrorMessage] = useState("");

	const queryUsers = useUsers();
	const updateStatusMutation = useUpdateUserStatus();
	const updateRoleMutation = useUpdateUserRole();

	const isUpdating =
		updateStatusMutation.isPending || updateRoleMutation.isPending;

	const users = queryUsers.data?.data?.users ?? [];
	const filteredUsers = useMemo(() => {
		const normalizedSearch = search.trim().toLowerCase();

		return users.filter((user) => {
			// Search by name or email
			const matchesSearch =
				user.name?.toLowerCase().includes(normalizedSearch) ||
				user.email?.toLowerCase().includes(normalizedSearch);

			// Filter by role or account status
			const matchesFilter = (() => {
				switch (filter) {
					case "trainee":
						return user.role === "trainee";

					case "supervisor":
						return user.role === "supervisor";

					case "admin":
						return user.role === "admin";

					case "active":
						return user.is_active === true;

					case "disabled":
						return user.is_active === false;

					default:
						return true;
				}
			})();
			return matchesSearch && matchesFilter;
		});
	}, [users, search, filter]);

	const close = () => {
		setDialog(null);
		setSelectedUser(null);
		setSelectedAction("");
		setNewRole("");
		setErrorMessage("");
	};

	const handleActionsClick = (user) => {
		setErrorMessage("");
		setSelectedUser(user);
		setDialog("actions");
	};

	const handleActionConfirm = (action, role) => {
		if (!action) return;

		if (action === "change-role" && (!role || role === selectedUser?.role)) {
			return;
		}
		setErrorMessage("");

		setNewRole(role);
		setSelectedAction(action);
		setDialog("confirm");
	};

	const handleFinalConfirm = async () => {
		if (!selectedUser?.id || isUpdating) return;
		setErrorMessage("");

		try {
			if (selectedAction === "disable") {
				await updateStatusMutation.mutateAsync({
					id: selectedUser.id,
					is_active: false,
				});
			} else if (selectedAction === "enable") {
				await updateStatusMutation.mutateAsync({
					id: selectedUser.id,
					is_active: true,
				});
			} else if (selectedAction === "change-role") {
				if (!newRole || newRole === selectedUser.role) return;

				await updateRoleMutation.mutateAsync({
					id: selectedUser.id,
					role: newRole,
				});
			} else {
				return;
			}

			close();
		} catch (error) {
			setErrorMessage(getApiErrorMessage(error));
		}
	};

	const pageSize = 10;
	const totalPages = Math.ceil(filteredUsers.length / pageSize);
	const startIndex = (currentPage - 1) * pageSize;
	const endIndex = startIndex + pageSize;
	const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
	const arrayOfPages = Array.from({ length: totalPages }, (_, i) => i + 1);
	const resultsText = `Showing ${filteredUsers.length === 0 ? 0 : startIndex + 1}–${filteredUsers.length === 0 ? 0 : Math.min(endIndex, filteredUsers.length)} of ${filteredUsers.length}`;

	useEffect(() => {
		if (totalPages === 0) {
			setCurrentPage(1);
			return;
		}

		if (currentPage > totalPages) {
			setCurrentPage(totalPages);
		}
	}, [currentPage, totalPages]);

	useEffect(() => {
		setCurrentPage(1);
	}, [filter, search]);

	return (
		<>
			<PageHeader
				eyebrow="DIRECTORY & ROLES"
				title="Users"
				description="View all trainees and supervisors, manage account status, and update role assignments."
			/>

			<UsersTable
				users={paginatedUsers}
				startIndex={startIndex}
				search={search}
				setSearch={setSearch}
				filter={filter}
				setFilter={setFilter}
				resultsText={resultsText}
				onActionsClick={handleActionsClick}
			/>

			{totalPages > 1 && (
				<Pagination
					currentPage={currentPage}
					onPageChange={setCurrentPage}
					pages={arrayOfPages}
				/>
			)}

			<UserActionsModal
				open={dialog === "actions"}
				onClose={close}
				onConfirm={handleActionConfirm}
				user={selectedUser}
			/>

			<ConfirmationDialog
				open={dialog === "confirm"}
				onClose={close}
				onYes={handleFinalConfirm}
				onNo={close}
				isLoading={isUpdating}
				errorMessage={errorMessage}
				message={
					selectedAction === "disable"
						? `Are you sure you want to disable ${selectedUser?.name}'s account?`
						: selectedAction === "enable"
							? `Are you sure you want to enable ${selectedUser?.name}'s account?`
							: `Are you sure you want to change ${selectedUser?.name}'s role to ${newRole}?`
				}
			/>
		</>
	);
}
