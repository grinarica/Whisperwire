import { useState } from "react"
import { authClient } from "../lib/auth-client"
import { useNavigate } from "react-router"

export default function SignUp() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    })

    const navigate = useNavigate()

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

        const signupRequest = await authClient.signUp.email({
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

    return (
        <div>
            <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center gap-10 w-full max-w-xl bg-amber-400">
                <h1 className="text-5xl">Sign Up</h1>

                <div className="flex flex-col">
                    <span>Name</span>
                    <input type="text" placeholder="John Doe" className="p-3" 
                        onChange={(e: React.ChangeEvent<HTMLInputElement >) => setForm({...form, name: e.target.value})} 
                    />
                </div>

                <div className="flex flex-col">
                    <span>Email</span>
                    <input type="email" placeholder="example@gmail.com" className="p-3"
                        onChange={(e: React.ChangeEvent<HTMLInputElement >) => setForm({...form, email: e.target.value})} 
                    />
                </div>

                <div className="flex flex-col">
                    <span>Password</span>
                    <input type="password" placeholder="********" className="p-3" 
                        onChange={(e: React.ChangeEvent<HTMLInputElement >) => setForm({...form, password: e.target.value})} 
                    />
                </div>

                <button type="submit">Submit</button>
            </form>
        </div>
    )
}
