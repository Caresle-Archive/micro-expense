import { Button, Input } from "@heroui/react"
import { useMutation } from "@tanstack/react-query"
import LoginService from "../../services/login.service"
import { useState } from "react"
import { toast } from "sonner"

export default function LoginPage() {
	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")

	const mut = useMutation({
		mutationFn: ({ email, password }: { email: string; password: string }) =>
			LoginService.login(email, password),
		onSuccess: () => {
			toast.success("Login Successful")
			window.location.href = "/"
		},
	})

	const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		mut.mutate({ email, password })
	}

	return (
		<div className="bg-slate-200 h-screen w-full flex flex-col justify-center items-center dark:bg-foreground-50">
			<form
				className="bg-white rounded-lg h-[50vh] w-1/3 shadow border flex flex-col gap-2 p-2 dark:bg-foreground-100/50 dark:border-foreground-50"
				onSubmit={onSubmit}
			>
				<div className="flex-1">
					<h1 className="font-semibold text-center text-lg dark:text-foreground">
						Micro Expenses
					</h1>
					<div className="size-48 bg-foreground-300 rounded-full mx-auto flex items-center justify-center text-5xl">
						E
					</div>
				</div>
				<div className="flex flex-col gap-2 flex-1">
					<Input
						disabled={mut.isPending}
						type="text"
						placeholder="test@test.com"
						label="Email"
						value={email}
						onChange={e => setEmail(e.target.value)}
					/>
					<Input
						disabled={mut.isPending}
						type="password"
						placeholder="Password"
						label="Password"
						value={password}
						onChange={e => setPassword(e.target.value)}
					/>
					<Button
						color="primary"
						type="submit"
						disabled={!email || !password || mut.isPending}
					>
						Login
					</Button>
				</div>
			</form>
		</div>
	)
}
