import React from 'react'

const LoadingScreen = () => {
    return (
        <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
            {/* Ambient background glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
            <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-cyan-400/5 rounded-full blur-[100px]" />

            <div className="relative flex flex-col items-center gap-8">
                {/* Animated logo container */}
                <div className="relative">
                    {/* Outer rotating ring */}
                    <div className="absolute inset-0 w-20 h-20 rounded-full border-2 border-transparent border-t-cyan-400 border-r-cyan-600 animate-spin" />
                    {/* Inner counter-rotating ring */}
                    <div className="absolute inset-1 w-18 h-18 rounded-full border-2 border-transparent border-b-cyan-300 border-l-cyan-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
                    {/* Center pulsing core */}
                    <div className="w-20 h-20 rounded-full bg-linear-to-br from-cyan-400 to-cyan-700 flex items-center justify-center shadow-[0_0_30px_rgba(0,255,255,0.4)] animate-pulse">
                        <svg className="w-9 h-9 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                    </div>
                </div>

                {/* Loading text with animated dots */}
                <div className="flex items-center gap-1">
                    <span className="text-gray-400 text-sm font-medium tracking-widest uppercase">Loading</span>
                    <span className="flex gap-1 ml-1">
                        <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce" />
                        <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.15s]" />
                        <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.3s]" />
                    </span>
                </div>

                {/* Subtle progress bar */}
                <div className="w-48 h-0.5 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-linear-to-r from-cyan-400 to-cyan-600 rounded-full animate-loading-bar" />
                </div>
            </div>

            {/* Keyframes for the loading bar */}
            <style>{`
                @keyframes loading-bar {
                    0% { width: 0%; transform: translateX(0); }
                    50% { width: 60%; }
                    100% { width: 100%; transform: translateX(0); }
                }
                .animate-loading-bar {
                    animation: loading-bar 1.5s ease-in-out infinite;
                }
            `}</style>
        </div>
    )
}

export default LoadingScreen
