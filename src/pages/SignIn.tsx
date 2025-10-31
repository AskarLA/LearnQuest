import { FormEvent } from 'react'

export function SignIn() {
	function onSubmit(e: FormEvent) {
		e.preventDefault()
		// TODO: Hook up Firebase email sign in
	}
	return (
		<div className="max-w-md mx-auto card p-6">
			<h1 className="text-2xl font-bold mb-4">Welcome back</h1>
			<form className="space-y-3" onSubmit={onSubmit}>
				<input className="w-full rounded-lg bg-white/10 px-3 py-2" placeholder="Email" type="email" required />
				<input className="w-full rounded-lg bg-white/10 px-3 py-2" placeholder="Password" type="password" required />
				<button className="btn w-full" type="submit">Sign in</button>
			</form>
			<div className="h-px bg-white/10 my-4" />
			<button className="btn w-full bg-white/10 text-white hover:bg-white/20">Sign in with Google</button>
		</div>
	)
}
