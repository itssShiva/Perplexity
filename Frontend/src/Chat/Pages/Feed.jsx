import React, { useEffect } from 'react'
import { useChat } from '../hooks/useChat'

const Feed = () => {

    const chat = useChat()

    useEffect(() => {
        chat.initializeSocketConnection()
    }, [])
    return (
        <div>Feed</div>
    )
}

export default Feed