import { Link } from "react-router"
import { authClient } from "../lib/auth-client"

function Navbar() {
    const { 
        data: session, 
        isPending, //loading state
        error, //error object
        refetch //refetch the session
    } = authClient.useSession()

    if (isPending) return
  return (
    <nav className="flex w-full justify-between items-center p-5 bg-neutral-200">
        <div>
            <Link to="/" className="text-xl">Encrypted Chat</Link>
        </div>
        
        <div className="flex flex-row gap-3">
            {!session &&
                <>
                    <Link to="/signin">Sign In</Link>   
                    <Link to="/signup">Sign Up</Link>
                </>
            }
            {session &&
                <>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/addnewfriend">Add New Friend</Link>
                </>
            }
            
        </div>
    </nav>
  )
}

export default Navbar