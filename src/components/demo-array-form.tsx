import { useForm } from "@tanstack/react-form";
import { AlertCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export const DemoArrayForm = () => {
	const form = useForm({
		defaultValues: {
			skills: [] as { language: string; rating: number }[],
		},
		onSubmit: ({ value }) => {
			console.log(value);
		},
	});
	return (
		<Card className="w-[400px]">
			<CardHeader>
				<CardTitle>Example array form</CardTitle>
			</CardHeader>
			<CardContent>
				<form
					className="flex flex-col gap-4"
					onSubmit={(e) => {
						e.preventDefault();
						e.stopPropagation();
					}}
				>
					<div>
						<form.Field
							name="skills"
							mode="array"
							children={(field) => (
								<>
									<Label className="mr-2">Skills</Label>
									{field.state.value.map((_, index) => (
										<div key={index} className="flex gap-2 my-2">
											<form.Field
												name={`skills[${index}].language`}
												children={(subField) => (
													<Input
														type="text"
														value={subField.state.value ?? ""}
														autoFocus
														onChange={(e) =>
															subField.handleChange(e.target.value)
														}
													/>
												)}
											/>
											<form.Field
												name={`skills[${index}].rating`}
												children={(subField) => (
													<Input
														type="number"
														value={subField.state.value ?? 0}
														onChange={(e) =>
															subField.handleChange(e.target.valueAsNumber)
														}
													/>
												)}
											/>
											<Button
												variant={"destructive"}
												onClick={() => field.removeValue(index)}
											>
												<X />
											</Button>
										</div>
									))}
									<Button
										type="button"
										variant={"outline"}
										onClick={() => field.pushValue({ language: "", rating: 0 })}
									>
										Add
									</Button>
								</>
							)}
						/>
					</div>
					<form.Subscribe
						selector={(state) => state.errors}
						children={(errors) =>
							errors.length > 0 && (
								<Alert variant={"destructive"}>
									<AlertCircle className="h-4 w-4" />
									<AlertTitle>Error</AlertTitle>
									<AlertDescription>{errors}</AlertDescription>
								</Alert>
							)
						}
					/>
				</form>
			</CardContent>
			<CardFooter className="flex justify-between">
				<form.Subscribe
					selector={(state) => [state.canSubmit, state.isValidating]}
					children={([canSubmit, isValidating]) => (
						<Button
							onClick={form.handleSubmit}
							disabled={!canSubmit || isValidating}
						>
							Sign Up
						</Button>
					)}
				/>
			</CardFooter>
		</Card>
	);
};
