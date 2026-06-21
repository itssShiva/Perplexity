import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
const Register = () => {


    const { handleRegister, loading, error } = useAuth()
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }


    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const data = await handleRegister(formData)
            if (data?.user) {
                navigate("/login", { replace: true });
            }
        } catch (error) {
            console.log(error.message)
        }

    }

    return (
        <div className="min-h-screen bg-linear-to-br from-black via-gray-900 to-cyan-950 flex items-center justify-center px-4">
            <div className="w-full max-w-md">

                {/* Card */}
                <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/30 rounded-2xl shadow-[0_0_40px_rgba(0,255,255,0.1)] p-8">

                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-cyan-400 to-cyan-700 shadow-[0_0_20px_rgba(0,255,255,0.4)] mb-4">
                            <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold bg-linear-to-r from-cyan-300 to-cyan-500 bg-clip-text text-transparent">
                            Create Account
                        </h1>
                        <p className="text-gray-400 text-sm mt-1">Join us today — it's free</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Name */}
                        <div className="group">
                            <label className="block text-cyan-400 text-sm font-medium mb-1.5">
                                Full Name
                            </label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-3 flex items-center text-cyan-500">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </span>
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    required
                                    className="w-full pl-10 pr-4 py-3 bg-gray-900/80 border border-cyan-800/50 rounded-xl text-gray-100 placeholder-gray-500 text-sm
                                               focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20
                                               transition-all duration-300"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="group">
                            <label className="block text-cyan-400 text-sm font-medium mb-1.5">
                                Email Address
                            </label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-3 flex items-center text-cyan-500">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </span>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    required
                                    className="w-full pl-10 pr-4 py-3 bg-gray-900/80 border border-cyan-800/50 rounded-xl text-gray-100 placeholder-gray-500 text-sm
                                               focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20
                                               transition-all duration-300"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="group">
                            <label className="block text-cyan-400 text-sm font-medium mb-1.5">
                                Password
                            </label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-3 flex items-center text-cyan-500">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </span>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    required
                                    className="w-full pl-10 pr-4 py-3 bg-gray-900/80 border border-cyan-800/50 rounded-xl text-gray-100 placeholder-gray-500 text-sm
                                               focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20
                                               transition-all duration-300"
                                />
                            </div>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/40 rounded-xl px-4 py-3">
                                <svg className="w-4 h-4 text-red-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <p className="text-red-400 text-sm">{error}</p>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full py-3 rounded-xl font-semibold text-sm text-black
                                       bg-linear-to-r from-cyan-400 to-cyan-600
                                       hover:from-cyan-300 hover:to-cyan-500
                                       shadow-[0_0_20px_rgba(0,255,255,0.3)]
                                       hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]
                                       active:scale-95 transition-all duration-300 mt-2"
                        >
                            Create Account
                        </button>

                    </form>

                    {/* Footer */}
                    <p className="text-center text-gray-500 text-sm mt-6">
                        Already have an account?{' '}
                        <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors duration-200">
                            Sign In
                        </Link>
                    </p>
                </div>


            </div>
        </div>
    )
}

export default Register