import { useState } from "react";
import PageHeader from "../components/PageHeader";
import AssignmentsTable from "../components/AssignmentsTable";
import Pagination from "../components/Pagination";
import { assignments, pageDescription } from "../data/placeholderData";

export default function CompanyAssignmentsPage() {
	const [currentPage, setCurrentPage] = useState(1);

	return (
		<>
			<PageHeader
				title="Company assignments dashboard"
				description={pageDescription}
			/>

			<AssignmentsTable assignments={assignments} />
			<Pagination currentPage={currentPage} onPageChange={setCurrentPage} />
		</>
	);
}
