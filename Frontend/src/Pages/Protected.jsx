import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import LoadingScreen from '../components/LoadingScreen'

const Protected = ({ children }) => {

    const user = useSelector(state => state.user.user)
    const loading = useSelector(state => state.user.loading)

    if (loading) {
        return <LoadingScreen />
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    return children
}

export default Protected