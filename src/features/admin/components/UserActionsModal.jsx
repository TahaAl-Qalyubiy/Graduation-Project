import { useEffect, useState } from "react";
import Modal from "./Modal";
import Button from "./Button";

const ACTIONS = [
	{ value: "change-role", label: "Change role" },
	{ value: "disable", label: "Disable account" },
	{ value: "enable", label: "Enable account" },
];

export default function UserActionsModal({ open, onClose, onConfirm }) {
	const [selected, setSelected] = useState("");

	useEffect(() => {
		if (open) {
			setSelected("");
		}
	}, [open]);

	const handleConfirm = () => {
		if (!selected) return;
		onConfirm?.(selected);
	};

	return (
		<Modal open={open} onClose={onClose} size="sm">
			<fieldset className="space-y-4">
				<legend className="sr-only">Choose an action</legend>

				{ACTIONS.map((action) => (
					<label
						key={action.value}
						className="flex cursor-pointer items-center gap-3 text-sm font-semibold text-(--text)"
					>
						<input
							type="radio"
							name="user-action"
							value={action.value}
							checked={selected === action.value}
							onChange={() => setSelected(action.value)}
							className="h-5 w-5 accent-(--primary)"
						/>

						{action.label}
					</label>
				))}
			</fieldset>

			<div className="mt-8 flex justify-end">
				<Button variant="pill" disabled={!selected} onClick={handleConfirm}>
					OK
				</Button>
			</div>
		</Modal>
	);
}
