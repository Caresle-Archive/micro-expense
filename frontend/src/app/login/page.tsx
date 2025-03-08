import { Button, Input } from "@heroui/react"

export default function LoginPage() {
	return (
		<div className="bg-slate-200 h-screen w-full flex flex-col justify-center items-center">
			<form className="bg-white rounded-lg h-[50vh] w-1/3 shadow border flex flex-col gap-2 p-2">
				<div className="flex-1">
					<h1 className="font-semibold text-center">Micro Expenses</h1>
				</div>
				<div className="flex flex-col gap-2 flex-1">
					<Input type="text" placeholder="Username" label="Username" />
					<Input type="password" placeholder="Password" label="Password" />
					<Button color="primary">Login</Button>
				</div>
			</form>
		</div>
	)
}
