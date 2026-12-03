import { useState } from "react";

import PageHeader from "../components/PageHeader";
import UsersTable from "../components/UsersTable";
import Pagination from "../components/Pagination";
import UserActionsModal from "../components/UserActionsModal";
import ConfirmationDialog from "../components/ConfirmationDialog";

import { users, pageDescription } from "../data/placeholderData";

import { useUsers } from "../hooks/useUsers";

export default function UsersPage() {
	const [dialog, setDialog] = useState(null);
	const [selectedUser, setSelectedUser] = useState(null);
	const [selectedAction, setSelectedAction] = useState("");

	const queryUsers = useUsers();

	const close = () => {
		setDialog(null);
		setSelectedUser(null);
		setSelectedAction("");
	};

	const handleActionsClick = (user) => {
		setSelectedUser(user);
		setDialog("actions");
	};

	const handleActionConfirm = (action) => {
		if (!action) return;

		setSelectedAction(action);
		setDialog("confirm");
	};

	const handleFinalConfirm = () => {
		// UI only: no account changes happen here.
		close();
	};

	return (
		<>
			<PageHeader title="Users" description={pageDescription} />

			<UsersTable users={users} onActionsClick={handleActionsClick} />

			<Pagination currentPage={1} />

			<UserActionsModal
				open={dialog === "actions"}
				onClose={close}
				onConfirm={handleActionConfirm}
			/>

			<ConfirmationDialog
				open={dialog === "confirm"}
				onClose={close}
				onYes={handleFinalConfirm}
				onNo={close}
				message={
					selectedUser
						? `Are you sure you want to ${selectedAction.replace("-", " ")} for ${selectedUser.name}?`
						: "Are you sure?"
				}
			/>
		</>
	);
}
