import { useEffect } from "react"
import { authClient } from "../lib/auth-client"

function Dashboard() {
    const checkSession = async () => {
        const session = await authClient.getSession()
        if (!session.data) {
            console.log('User not logged in')
        }
    }

    const logout = async () => {
        await authClient.signOut()
    }

    useEffect(() => {
        checkSession()
    }, [])

  return (
    <div className="w-full h-full flex flex-col gap-2 items-center justify-center">
        <p className="text-5xl mb-32">Dashboard</p>

        <button onClick={() => checkSession()}>Check Session</button>
        <button onClick={() => logout()}>Logout</button>
    </div>
  )
}

export default Dashboard