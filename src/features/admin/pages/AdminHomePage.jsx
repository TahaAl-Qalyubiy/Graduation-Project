import PageHeader from "../components/PageHeader";
import StatsBanner from "../components/StatsBanner";
import NavCard from "../components/NavCard";
import {
	adminStats,
	adminNavCards,
	pageDescription,
} from "../data/placeholderData";

export default function AdminHomePage() {
	return (
		<>
			<PageHeader title="Home" description={pageDescription} />

			<StatsBanner stats={adminStats} />

			<div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
				{adminNavCards.map((card) => (
					<NavCard key={card.to} title={card.title} to={card.to} />
				))}
			</div>
		</>
	);
}
