import ClientPage from "./_components/client_page";

export default function Page() {
	return (
		<div className="p-6 flex flex-col items-center gap-8">
			<h1 className="text-center text-3xl w-full">
				Graph Traversal Demonstration
			</h1>

			<ClientPage />
		</div>
	);
}
