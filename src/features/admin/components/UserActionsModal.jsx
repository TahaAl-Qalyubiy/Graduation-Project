import { useEffect, useState } from "react";
import Modal from "./Modal";
import Button from "./Button";
const ACTIONS = [
	{ value: "change-role", label: "Change role" },
	{ value: "disable", label: "Disable account" },
	{ value: "enable", label: "Enable account" },
];

const ROLES = [
	{ value: "trainee", label: "Trainee" },
	{ value: "supervisor", label: "Supervisor" },
	{ value: "admin", label: "Admin" },
];

export default function UserActionsModal({ open, onClose, onConfirm, user }) {
	const [selected, setSelected] = useState("");
	const [newRole, setNewRole] = useState("");

	useEffect(() => {
		if (open) {
			setSelected("");
			setNewRole(user?.role ?? "");
		}
	}, [open, user]);

	const handleConfirm = () => {
		if (!selected) return;
		if (selected === "change-role" && !newRole) return;

		onConfirm?.(selected, newRole);
	};

	const isRoleChange = selected === "change-role";

	return (
		<Modal open={open} onClose={onClose} size="sm">
			<div className="space-y-5">
				{/* Header */}
				<div className="flex items-center justify-between gap-3">
					<div className="min-w-0">
						<p className="truncate text-xs font-semibold uppercase tracking-wide text-(--text-muted)">
							{user?.name ?? "User"}
							{user?.id && ` (#${user.id})`}
						</p>
					</div>
				</div>

				{/* Actions */}
				<fieldset className="space-y-3">
					<legend className="sr-only">Choose an action</legend>

					{ACTIONS.map((action) => {
						const active = selected === action.value;

						return (
							<div key={action.value} className="space-y-2">
								<label
									className={`
                    flex cursor-pointer items-center gap-3 rounded-xl
                    border px-3 py-3 text-sm font-medium
                    transition-colors
                    ${
											active
												? "border-(--primary) bg-(--surface-2)"
												: "border-(--border) bg-(--surface)"
										}
                  `}
								>
									<input
										type="radio"
										name="user-action"
										value={action.value}
										checked={active}
										onChange={() => setSelected(action.value)}
										className="h-4 w-4 accent-(--primary)"
									/>

									<span className="text-(--text)">{action.label}</span>
								</label>

								{/* Role selector */}
								{action.value === "change-role" && active && (
									<div className="pl-7">
										<label htmlFor="new-user-role" className="sr-only">
											Set role
										</label>

										<select
											id="new-user-role"
											value={newRole}
											onChange={(event) => setNewRole(event.target.value)}
											className="
                        w-full rounded-lg border border-(--border)
                        bg-(--surface) px-3 py-2 text-sm
                        text-(--text) outline-none
                        transition-colors
                        focus:border-(--primary)
                      "
										>
											<option value="" disabled>
												Select a role
											</option>

											{ROLES.map((role) => (
												<option key={role.value} value={role.value}>
													Set Role: {role.label}
												</option>
											))}
										</select>
									</div>
								)}
							</div>
						);
					})}
				</fieldset>

				{/* Footer */}
				<div className="flex justify-end pt-2">
					<Button
						variant="pill"
						disabled={
							!selected ||
							(isRoleChange && (!newRole || newRole === user?.role))
						}
						onClick={handleConfirm}
					>
						OK
					</Button>
				</div>
			</div>
		</Modal>
	);
}
