import { createFileRoute } from "@tanstack/react-router";
import { DemoArrayForm } from "@/components/demo-array-form";

export const Route = createFileRoute("/")({ component: App });

function App() {
	return (
		<div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
			<DemoArrayForm />
		</div>
	);
}
