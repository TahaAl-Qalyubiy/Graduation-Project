import CircularProgress from "@mui/material/CircularProgress";

import Modal from "./Modal";
import Button from "./Button";
import AssignmentStatusBadge from "./AssignmentStatusBadge";

import { useAssignmentDetails } from "../hooks/useAssignmentDetails";
import { getApiErrorMessage } from "../../../utils/apiError";
import { extractAssignmentDetails } from "../utils/assignmentUtils";

export default function AssignmentDetailsModal({
	open,
	assignmentId,
	onClose,
}) {
	const queryDetails = useAssignmentDetails(open ? assignmentId : null);

	const details = queryDetails.data
		? extractAssignmentDetails(queryDetails.data)
		: null;

	return (
		<Modal open={open} onClose={onClose} size="md" showClose={true}>
			<div className="-mt-7 space-y-5">
				{/* Eyebrow */}
				<p className="pr-10 text-[11px] font-semibold tracking-[0.14em] text-(--text2) uppercase">
					ASSIGNMENT SUMMARY
				</p>

				{/* Loading State */}
				{queryDetails.isLoading ? (
					<div
						className="flex flex-col items-center justify-center gap-3 py-10"
						aria-busy="true"
						aria-label="Loading assignment details"
					>
						<CircularProgress size={26} sx={{ color: "var(--primary)" }} />
						<p className="text-sm text-(--text2)">
							Loading assignment details...
						</p>
					</div>
				) : queryDetails.isError ? (
					/* Error State */
					<div
						role="alert"
						className="space-y-4 rounded-xl border border-red-500/25 bg-red-500/10 p-4 text-center"
					>
						<p className="text-sm font-semibold text-(--text)">
							Unable to load assignment details
						</p>
						<p className="text-xs text-red-500">
							{getApiErrorMessage(queryDetails.error)}
						</p>
						<div className="flex items-center justify-center gap-3 pt-1">
							<Button
								variant="outline"
								onClick={() => queryDetails.refetch()}
							>
								Try again
							</Button>
						</div>
					</div>
				) : details ? (
					/* Loaded Details */
					<>
						<div className="space-y-1">
							<h2 className="text-xl font-bold tracking-tight text-(--text)">
								{details.scenarioTitle || "Untitled Scenario"}
							</h2>

							<p className="text-sm text-(--text2)">
								Trainee: {details.traineeName || "—"}
								{details.traineeEmail &&
									details.traineeEmail !== details.traineeName && (
										<span className="ml-1.5 text-xs">
											({details.traineeEmail})
										</span>
									)}
							</p>
						</div>

						<div className="space-y-3.5 rounded-xl border border-(--border) bg-(--bg) px-4 py-4 text-sm">
							<div className="flex items-center justify-between gap-4">
								<span className="text-(--text2)">Status</span>
								<AssignmentStatusBadge status={details.status} />
							</div>

							<div className="flex items-center justify-between gap-4">
								<span className="text-(--text2)">Assigned Date</span>
								<span className="font-semibold text-(--text)">
									{details.assignedDate || "—"}
								</span>
							</div>

							{details.dueDate && (
								<div className="flex items-center justify-between gap-4">
									<span className="text-(--text2)">Due Date</span>
									<span className="font-semibold text-(--text)">
										{details.dueDate}
									</span>
								</div>
							)}

							{details.evaluationScore !== null && (
								<div className="flex items-center justify-between gap-4">
									<span className="text-(--text2)">AI Evaluation Score</span>
									<span className="font-semibold text-(--text)">
										{details.evaluationScore} / 100
									</span>
								</div>
							)}

							{details.session === null ? (
								<div className="flex items-center justify-between gap-4 border-t border-(--border) pt-3 text-xs">
									<span className="text-(--text2)">Simulation Session</span>
									<span className="text-(--text2)">Not started yet</span>
								</div>
							) : (
								(details.session.startedAt || details.session.completedAt) && (
									<div className="space-y-2 border-t border-(--border) pt-3 text-xs">
										{details.session.startedAt && (
											<div className="flex items-center justify-between gap-4">
												<span className="text-(--text2)">Session Started</span>
												<span className="font-medium text-(--text)">
													{details.session.startedAt}
												</span>
											</div>
										)}
										{details.session.completedAt && (
											<div className="flex items-center justify-between gap-4">
												<span className="text-(--text2)">
													Session Completed
												</span>
												<span className="font-medium text-(--text)">
													{details.session.completedAt}
												</span>
											</div>
										)}
									</div>
								)
							)}
						</div>
					</>
				) : (
					<p className="py-6 text-center text-sm text-(--text2)">
						No assignment details available.
					</p>
				)}

				{/* Footer */}
				<div className="flex justify-end pt-1">
					<Button
						variant="pillPrimary"
						className="min-w-24"
						onClick={onClose}
					>
						Close
					</Button>
				</div>
			</div>
		</Modal>
	);
}
