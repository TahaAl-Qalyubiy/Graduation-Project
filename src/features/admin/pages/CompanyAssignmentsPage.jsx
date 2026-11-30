import PageHeader from "../components/PageHeader";
import AssignmentsTable from "../components/AssignmentsTable";
import Pagination from "../components/Pagination";
import { assignments, pageDescription } from "../data/placeholderData";

export default function CompanyAssignmentsPage() {
	return (
		<>
			<PageHeader
				title="Company assignments dashboard"
				description={pageDescription}
			/>

			<AssignmentsTable assignments={assignments} />
			<Pagination currentPage={1} />
		</>
	);
}
