import { Outlet } from "react-router-dom"
import { useAuth } from "./hooks/useAuth"
import { useEffect } from "react"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

const App = () => {
    const auth = useAuth()
    useEffect(() => {
        auth.handlegetMe();
    }, [])
    return (
        <div>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                closeOnClick
                pauseOnHover
                theme="dark"
            />
            <Outlet />
        </div>
    )
}

export default App