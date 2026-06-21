import { createBrowserRouter } from 'react-router-dom'
import App from '../App.jsx'
import Login from '../Pages/Login.jsx'
import Register from '../Pages/Register.jsx'
import Feed from '../Chat/Pages/Feed.jsx'
import Protected from '../Pages/Protected.jsx'
import PublicRoute from '../Pages/PublicRoute.jsx'


const appRoute = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: 'login',
                element: <PublicRoute><Login /></PublicRoute>
            },
            {
                path: 'register',
                element: <PublicRoute><Register /></PublicRoute>
            },
            {
                path: '/',
                index: true,
                element: <Protected><Feed /></Protected>
            }
        ]
    }
])
export default appRoute