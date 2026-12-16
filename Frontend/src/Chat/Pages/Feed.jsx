import React, { useEffect, useState, useRef } from 'react'
import { useChat } from '../hooks/useChat'
import { useSelector } from 'react-redux'
import { useAuth } from '../../hooks/useAuth'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { toast } from 'react-toastify'

const Feed = () => {
    const chat = useChat()
    const { user, handleLogout } = useAuth()
    const chats = useSelector(state => state.chat.chats) || [];
    const messages = useSelector(state => state.chat.messages) || [];

    const [activeChat, setActiveChat] = useState(null);
    const [input, setInput] = useState('');
    const [pendingMessage, setPendingMessage] = useState(null);
    const messagesEndRef = useRef(null);

    // Initial setup
    useEffect(() => {
        chat.initializeSocketConnection()
        chat.getChats();
    }, [])

    // Load messages when chat changes
    useEffect(() => {
        if (activeChat) {
            chat.getMessages(activeChat);
        }
    }, [activeChat])

    // Scroll to bottom when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, chat.isSending])

    const handleDelete = async (e, chatId) => {
        e.stopPropagation();
        await chat.deleteChats(chatId);
        if (activeChat === chatId) {
            setActiveChat(null);
        }
    }

    const handleSend = async () => {
        if (!input.trim() || chat.isSending) return;
        const msg = input.trim();
        setInput('');
        setPendingMessage(msg); // Show user message immediately

        try {
            const res = await chat.sendMessage({ message: msg, chatId: activeChat });
            if (!activeChat && res?.chatId) {
                // First message creates chat
                setActiveChat(res.chatId);
                await chat.getChats();
                await chat.getMessages(res.chatId);
            } else if (activeChat) {
                // Refresh messages for current chat
                await chat.getMessages(activeChat);
            }
        } catch (error) {
            console.error("Failed to send message:", error);
            toast.error(error.response?.data?.message || error.message || "Something went wrong. Please try again.");
        } finally {
            setPendingMessage(null); // Clear once real messages are loaded
        }
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    }

    return (
        <div className="fixed inset-0 flex bg-black text-gray-100 font-sans text-[13px] md:text-[14px]">
            {/* Ambient Background Lights - Made safe for rendering */}
            <div className="absolute top-0 left-0 w-[50vw] h-[50vh] bg-cyan-900/20 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[50vw] h-[50vh] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none translate-x-1/2 translate-y-1/2" />

            {/* Sidebar */}
            <div className="w-64 bg-gray-950/80 backdrop-blur-xl border-r border-white/5 flex flex-col shrink-0 z-20 h-full relative">
                <div className="p-4 border-b border-white/5 shrink-0">
                    <button
                        onClick={() => setActiveChat(null)}
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-black font-bold bg-linear-to-r from-cyan-400 via-cyan-500 to-cyan-600 hover:from-cyan-300 hover:to-cyan-400 shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] transition-all duration-200 active:scale-95"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
                        New Chat
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
                    {chats.length === 0 && chat.isLoadingChats && (
                        <div className="flex items-center justify-center space-x-2 py-6 text-cyan-500/50">
                            <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce" />
                            <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                            <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                        </div>
                    )}
                    {chats.length === 0 && !chat.isLoadingChats && (
                        <div className="text-center text-gray-600 py-6 text-xs uppercase tracking-widest font-semibold">No chats yet</div>
                    )}
                    {chats.map(c => (
                        <div
                            key={c._id}
                            onClick={() => setActiveChat(c._id)}
                            className={`group relative flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-200 ${activeChat === c._id ? 'bg-cyan-500/15 border border-cyan-500/30 shadow-[0_0_15px_rgba(0,255,255,0.1)] text-cyan-300' : 'hover:bg-white/5 text-gray-400 hover:text-gray-100 border border-transparent'}`}
                        >
                            {/* Active indicator bar */}
                            {activeChat === c._id && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-400 rounded-r-md shadow-[0_0_10px_rgba(0,255,255,0.5)]" />
                            )}

                            <span className="truncate font-medium pr-2 relative z-10 block w-full">
                                {c.title || 'New Conversation'}
                            </span>
                            <button
                                onClick={(e) => handleDelete(e, c._id)}
                                className={`relative z-10 text-red-400 hover:text-red-300 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-500/20 transition-all duration-200 shrink-0 ${chat.isDeleting ? 'cursor-not-allowed opacity-50' : ''}`}
                                disabled={chat.isDeleting}
                                title="Delete Chat"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                        </div>
                    ))}
                </div>

                {/* User Info & Logout */}
                <div className="p-4 border-t border-white/5 shrink-0">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-linear-to-br from-cyan-400 to-cyan-700 flex items-center justify-center text-black text-sm font-bold shrink-0">
                            {user?.username?.charAt(0)?.toUpperCase() || '?'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-medium text-gray-200 truncate">{user?.username || 'User'}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email || ''}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-red-400 border border-red-500/30 hover:bg-red-500/10 hover:border-red-500/50 transition-all duration-200 text-sm font-medium active:scale-95"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col relative z-10 min-w-0 h-full bg-black/40">
                {activeChat ? (
                    <div className="flex-1 flex flex-col h-full">
                        <header className="p-4 border-b border-white/5 bg-black/60 backdrop-blur-xl flex-none shadow-sm shrink-0">
                            <h2 className="text-base font-semibold bg-linear-to-r from-cyan-300 to-cyan-500 bg-clip-text text-transparent tracking-wide text-center drop-shadow-sm truncate px-4">
                                {chats.find(c => c._id === activeChat)?.title || 'Chat'}
                            </h2>
                        </header>

                        <main className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth custom-scrollbar">
                            <div className="max-w-4xl mx-auto space-y-6">
                                {messages.length === 0 && !chat.isLoadingMessages && (
                                    <div className="text-cyan-500/40 text-center mt-20 text-sm tracking-wider uppercase font-semibold animate-pulse">
                                        Chat session established.
                                    </div>
                                )}
                                {messages.map((msg) => (
                                    <div
                                        key={msg._id}
                                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 fade-in duration-300`}
                                    >
                                        <div className={`max-w-[85%] rounded-3xl p-4 leading-relaxed shadow-md backdrop-blur-sm ${msg.role === 'user' ? 'bg-cyan-900/40 text-cyan-50 border border-cyan-500/20 rounded-br-sm' : 'bg-white/5 text-gray-200 border border-white/5 rounded-bl-sm'}`}>
                                            {msg.role === 'user' ? (
                                                <p className="whitespace-pre-wrap">{msg.content}</p>
                                            ) : (
                                                <div className="ai-markdown">
                                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                        {msg.content}
                                                    </ReactMarkdown>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                {pendingMessage && (
                                    <div className="flex justify-end animate-in slide-in-from-bottom-2 fade-in duration-300">
                                        <div className="max-w-[85%] rounded-3xl p-4 leading-relaxed shadow-md backdrop-blur-sm bg-cyan-900/40 text-cyan-50 border border-cyan-500/20 rounded-br-sm">
                                            <p className="whitespace-pre-wrap">{pendingMessage}</p>
                                        </div>
                                    </div>
                                )}
                                {chat.isSending && (
                                    <div className="flex justify-start animate-in slide-in-from-bottom-2 fade-in duration-300">
                                        <div className="max-w-[85%] rounded-3xl p-4 bg-white/5 text-cyan-400 border border-cyan-500/10 rounded-bl-sm backdrop-blur-sm flex items-center gap-3">
                                            <div className="flex gap-1">
                                                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
                                                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                                                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>
                        </main>

                        <footer className="p-4 md:p-6 border-t border-white/5 bg-black/80 backdrop-blur-2xl flex-none shrink-0">
                            <div className="max-w-4xl mx-auto relative group">
                                <textarea
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Ask Perplexity anything..."
                                    rows="1"
                                    className="relative w-full bg-gray-900/60 backdrop-blur-xl border border-white/10 rounded-3xl py-4 pl-6 pr-14 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 shadow-inner transition-all duration-200 resize-none overflow-hidden"
                                    style={{ minHeight: '56px', maxHeight: '150px' }}
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim() || chat.isSending}
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2.5 bg-white/5 hover:bg-cyan-500/20 text-cyan-400 hover:text-cyan-300 rounded-2xl transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent  active:scale-95"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                </button>
                            </div>
                        </footer>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col h-full animate-in fade-in zoom-in-95 duration-500">
                        <main className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col items-center justify-center gap-8 text-center relative">
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-cyan-500/10 rounded-full blur-[60px]" />

                            <div className="relative w-24 h-24 rounded-3xl bg-linear-to-br from-cyan-400 to-cyan-700 shadow-[0_0_40px_rgba(0,255,255,0.3)] flex items-center justify-center">
                                <svg className="w-12 h-12 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                </svg>
                            </div>

                            <div className="relative z-10 space-y-3">
                                <h1 className="text-3xl md:text-5xl font-extrabold bg-linear-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent drop-shadow-lg tracking-tight">
                                    Welcome to Perplexity
                                </h1>
                                <p className="text-gray-400 text-base md:text-lg font-light tracking-wide max-w-md mx-auto">
                                    Select a chat or begin anew.
                                </p>
                            </div>
                        </main>

                        <footer className="p-4 md:p-6 border-t border-white/5 bg-black/80 backdrop-blur-2xl flex-none shrink-0 relative z-10">
                            <div className="max-w-4xl mx-auto relative group">
                                <textarea
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Start a new conversation..."
                                    rows="1"
                                    className="relative w-full bg-gray-900/60 backdrop-blur-xl border border-white/10 rounded-3xl py-4 pl-6 pr-14 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 shadow-inner transition-all duration-200 resize-none overflow-hidden"
                                    style={{ minHeight: '56px', maxHeight: '150px' }}
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim() || chat.isSending}
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2.5 bg-white/5 hover:bg-cyan-500/20 text-cyan-400 hover:text-cyan-300 rounded-2xl transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent  active:scale-95"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                </button>
                            </div>
                        </footer>
                    </div>
                )}
            </div>

            {/* Custom Scrollbar Styles for the app */}
            <style jsx global>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 5px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                }
                .custom-scrollbar:hover::-webkit-scrollbar-thumb {
                    background: rgba(0, 255, 255, 0.2);
                }
            `}</style>
        </div>
    )
}

export default Feed