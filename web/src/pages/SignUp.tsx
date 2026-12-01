import { useState } from "react"
import { authClient } from "../lib/auth-client"
import { Link, useNavigate } from "react-router"

export default function SignUp() {
    const [form, setForm] = useState({
        username: "",
        name: "",
        email: "",
        password: ""
    })

    const [usernameError, setUsernameError] = useState<null | string>(null)

    const navigate = useNavigate()

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

        const signupRequest = await authClient.signUp.email({
            username: form.username,
            name: form.name,
            email: form.email,
            password: form.password
        }, {
            onSuccess: (ctx) => {
                navigate("/dashboard")
            }
        })

        console.log(signupRequest)
    }

    const checkUsernameAvailability = async (usernameToCheck: string) => {
        if (usernameToCheck.length < 4) {
            setUsernameError("Username must be at least 4 characters long.")
            return
        }

        if (usernameToCheck.length > 30) {
            setUsernameError("Username should be less than 30 characters.")
            return
        }

        const { data } = await authClient.isUsernameAvailable({
            username: usernameToCheck,
        });

        console.log(data)

        // TODO: Add timer 500ms when user stop typing
    }

    return (
        <div className="w-full h-full flex justify-center items-start bg-neutral-200">
            <form onSubmit={handleSubmit} className="flex flex-col p-10 items-center justify-center gap-10 w-full max-w-xl bg-transparent mt-4">
                <h1 className="text-5xl">Sign Up</h1>

                <div className="flex flex-col w-full">
                    <span className="text-xl mb-1">Username</span>
                    <input type="text" placeholder="john_doe" className="p-3"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setForm({ ...form, username: e.target.value })
                            checkUsernameAvailability(e.target.value)
                        }}
                    />

                    {usernameError &&
                        <span className="mt-0">{usernameError}</span>
                    }
                </div>

                <div className="flex flex-col w-full">
                    <span className="text-xl mb-1">Name</span>
                    <input type="text" placeholder="John Doe" className="p-3"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, name: e.target.value })}
                    />
                </div>

                <div className="flex flex-col w-full">
                    <span className="text-xl mb-1">Email</span>
                    <input type="email" placeholder="example@gmail.com" className="p-3"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, email: e.target.value })}
                    />
                </div>

                <div className="flex flex-col w-full">
                    <span className="text-xl mb-1">Password</span>
                    <input type="password" placeholder="********" className="p-3"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, password: e.target.value })}
                    />
                </div>

                <button type="submit"
                    className="bg-neutral-800 hover:bg-neutral-900 transition w-52 text-neutral-100 flex items-center justify-center p-3"
                >Submit</button>

                <Link to="/signin" className="text-lg">Already have an account? Sign in here.</Link>
            </form>
        </div>
    )
}
