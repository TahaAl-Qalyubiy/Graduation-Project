import { useState } from "react";

import PageHeader from "../components/PageHeader";
import Button from "../components/Button";
import SopDocumentCard from "../components/SopDocumentCard";
import UploadSopModal from "../components/UploadSopModal";
import UploadSuccessDialog from "../components/UploadSuccessDialog";
import { PlusIcon } from "../components/icons";

import { sopDocuments, pageDescription } from "../data/placeholderData";

export default function SopDocumentsPage() {
	const [dialog, setDialog] = useState(null);

	const close = () => setDialog(null);

	const handleEdit = (document) => {
		console.log("Selected document:", document);
	};

	return (
		<>
			<PageHeader
				title="SOP Documents library"
				description={pageDescription}
				action={
					<Button variant="primary" onClick={() => setDialog("upload")}>
						<PlusIcon size={16} />
						Upload new SOP
					</Button>
				}
			/>

			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
				{sopDocuments.map((doc) => (
					<SopDocumentCard key={doc.id} document={doc} onEdit={handleEdit} />
				))}
			</div>

			<UploadSopModal
				open={dialog === "upload"}
				onClose={close}
				onUpload={() => setDialog("success")}
			/>

			<UploadSuccessDialog open={dialog === "success"} onClose={close} />
		</>
	);
}
