import { useEffect } from "react"
import { authClient } from "../lib/auth-client"
import axios from "axios"

function Dashboard() {
  const {
    data: session,
    isPending, //loading state
    error, //error object
    refetch //refetch the session
  } = authClient.useSession()

  /*
  const callApi = async () => {
    await axios.post(`${import.meta.env.VITE_API_URL}/api/user-number/new-number`, {}, {
      withCredentials: true
    })
  }

  useEffect(() => {
    callApi()
  }, [])
  */

  if (isPending) return

  return (
    <div className="w-full h-full flex flex-col gap-2 items-center justify-start bg-neutral-200">
      <p className="text-5xl mt-10 text-neutral-800">Dashboard</p>
      <p className="text-4xl mt-3 text-neutral-800">Welcome back {(session?.user.name)?.split(' ')[0]}!</p>
    </div>
  )
}

export default Dashboard