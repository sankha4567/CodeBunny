"use client"

import Link from "next/link"

export default function Header() {
    return (
        <header className="fixed top-0 w-full px-6 py-5 backdrop-blur-lg bg-white/10 dark:bg-black/10 border-b border-white/20 dark:border-gray-800/50 z-50">
            <nav className="max-w-6xl mx-auto flex justify-between items-center">
                <div className="flex items-center space-x-3 group">
                    <div className="relative">
                        {/* Code Bunny Logo - Bunny with Code Brackets */}
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 shadow-lg flex items-center justify-center relative overflow-hidden">
                            {/* Code Brackets Background */}
                            <div className="absolute inset-0 flex items-center justify-center text-white/20 text-lg font-mono transform rotate-12">
                                {"{ }"}
                            </div>
                            
                            {/* Bunny Face */}
                            <div className="relative z-10 flex flex-col items-center">
                                {/* Bunny Ears */}
                                <div className="flex space-x-1 mb-0.5">
                                    <div className="w-1 h-2 bg-white rounded-full transform -rotate-12"></div>
                                    <div className="w-1 h-2 bg-white rounded-full transform rotate-12"></div>
                                </div>
                                
                                {/* Bunny Head */}
                                <div className="w-3 h-3 bg-white rounded-full flex items-center justify-center">
                                    {/* Eyes */}
                                    <div className="flex space-x-0.5">
                                        <div className="w-0.5 h-0.5 bg-gray-800 rounded-full"></div>
                                        <div className="w-0.5 h-0.5 bg-gray-800 rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Coding Sparkles */}
                            <div className="absolute top-1 right-1 w-1 h-1 bg-cyan-300 rounded-full animate-ping"></div>
                            <div className="absolute bottom-1 left-1 w-0.5 h-0.5 bg-yellow-300 rounded-full animate-pulse"></div>
                        </div>
                        
                        {/* Status Dot */}
                        <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 animate-pulse border-2 border-white/50"></div>
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                        codeBunny
                    </span>
                </div>
                
                <div className="flex items-center space-x-3 text-sm">
                    <div className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 dark:bg-gray-800/30 backdrop-blur-sm border border-white/10 dark:border-gray-700/50">
                        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                        <span className="text-gray-600 dark:text-gray-400 text-xs font-medium">Made with</span>
                        <span className="text-red-500 animate-bounce">❤️</span>
                        <span className="text-gray-600 dark:text-gray-400 text-xs font-medium">by</span>
                    </div>
                    <Link
                        href={'https://www.linkedin.com/in/sankha-subhra-moitra-929428228/'}
                        target="_blank"
                        className="relative px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-gray-800 dark:text-white font-semibold hover:from-purple-500/30 hover:to-pink-500/30 hover:border-purple-400/50 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
                    >
                        <span className="relative z-10">Sankha</span>
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
                    </Link>
                </div>
            </nav>
        </header>
    )
}