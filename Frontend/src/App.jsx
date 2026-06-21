import { Outlet } from "react-router-dom"
import { useAuth } from "./hooks/useAuth"
import { useEffect } from "react"

const App = () => {
    const auth = useAuth()
    useEffect(() => {
        auth.handlegetMe();
    }, [])
    return (
        <div>
            <Outlet /></div>
    )
}

export default App