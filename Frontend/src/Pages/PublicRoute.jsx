import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const PublicRoute = ({ children }) => {
    const user = useSelector(state => state.user.user)
    const loading = useSelector(state => state.user.loading)

    if (loading) {
        return <div>Loading...</div>
    }

    // If user is already logged in, redirect them to the feed
    if (user) {
        return <Navigate to="/" replace />
    }

    return children
}

export default PublicRoute
