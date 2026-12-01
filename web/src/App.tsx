import { useEffect } from "react"
import { BrowserRouter, Route, Routes } from "react-router"
import Home from "./pages/Home"
import SignUp from "./pages/SignUp"
import Navbar from "./components/Navbar"
import SignIn from "./pages/SignIn"
import Dashboard from "./pages/Dashboard"
import AddNewFriend from "./pages/AddNewFriend"

function App() {
  useEffect(() => {
    console.log(import.meta.env.VITE_API_URL)
  }, [])

  return (
    <div className="flex flex-col bg-neutral-100 h-svh w-svw">
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route index element={<Home />} />

          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/addnewfriend" element={<AddNewFriend />} />
        </Routes>
      </BrowserRouter>
    </div>

  )
}

export default App
