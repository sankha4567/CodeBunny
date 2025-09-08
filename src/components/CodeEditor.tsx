"use client";

import React, { useState } from "react";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { coldarkDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useGradient } from "@/hooks/useGradient";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/hooks/useLanguage";
import { useFontSize } from "@/hooks/useFontSize";
import { useBackground } from "@/hooks/useBackground";
import { useCodePreview } from "@/hooks/useCodePreview";
import { Textarea } from "./ui/textarea";

export default function CodeEditor() {
    const [code, setCode] = useState<string>("");
    const { gradient } = useGradient();
    const { theme } = useTheme();
    const { language } = useLanguage();
    const { fontSize } = useFontSize();
    const { isBackgroundHidden } = useBackground();
    const { setPreviewRef } = useCodePreview();

    return (
        <div className="flex w-full flex-col gap-8 items-center pb-6 mt-24 justify-center dark:text-white max-sm:px-4 mb-12">
            {/* Input Section */}
            <div className="w-full max-w-2xl space-y-6">
                <div className="text-center space-y-3 mb-8">
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Code Beautifier
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Transform your code into beautiful, shareable snippets
                    </p>
                </div>
                
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                    <Textarea
                        className="relative w-full h-48 p-6 rounded-xl bg-white/5 dark:bg-gray-900/50 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-purple-400/50 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300 resize-none font-mono text-sm leading-relaxed shadow-xl"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="// Paste your code here...
// It will be automatically formatted and beautified!

function hello() {
    console.log('Hello, World!');
}"
                    />
                    
                    {/* Code Stats */}
                    <div className="absolute bottom-4 right-6 flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400 bg-white/10 dark:bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">
                        <span>Lines: {code.split('\n').length}</span>
                        <span>•</span>
                        <span>Chars: {code.length}</span>
                    </div>
                </div>
            </div>

            {/* Preview Section */}
            <div className="w-full max-w-4xl">
                <div className="text-center mb-6">
                    <div className="inline-flex items-center space-x-2 bg-white/5 dark:bg-gray-800/30 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10 dark:border-gray-700/50">
                        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Live Preview</span>
                    </div>
                </div>

                <div
                    ref={setPreviewRef}
                    className={`relative group w-fit min-w-[20vw] max-sm:w-full mx-auto transition-all duration-500 ${
                        isBackgroundHidden ? '!bg-none shadow-none' : 'shadow-2xl hover:shadow-purple-500/25'
                    }`}
                    style={{ 
                        background: isBackgroundHidden ? 'transparent' : gradient,
                        borderRadius: '24px',
                        padding: isBackgroundHidden ? '0' : '32px'
                    }}
                >
                    {/* Background Decoration */}
                    {!isBackgroundHidden && (
                        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-3xl"></div>
                    )}
                    
                    <div className="relative">
                        {/* Enhanced Window Controls */}
                        <div className="flex items-center justify-between px-6 py-4 bg-gray-800/90 backdrop-blur-sm rounded-t-2xl border-b border-gray-700/50">
                            <div className="flex items-center space-x-3">
                                <div className="flex items-center space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors cursor-pointer shadow-lg"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors cursor-pointer shadow-lg"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors cursor-pointer shadow-lg"></div>
                                </div>
                                <div className="ml-4 text-xs text-gray-400 font-mono">
                                    {language}.{language === 'javascript' ? 'js' : language === 'typescript' ? 'ts' : language === 'python' ? 'py' : 'txt'}
                                </div>
                            </div>
                            
                            {/* Language Badge */}
                            <div className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs font-medium rounded-full border border-purple-500/30">
                                {language.toUpperCase()}
                            </div>
                        </div>

                        <SyntaxHighlighter
                            language={language}
                            style={typeof theme === 'string' ? coldarkDark : theme}
                            customStyle={{
                                fontSize: `${fontSize}px`,
                                borderRadius: "0 0 16px 16px",
                                padding: '24px',
                                margin: 0,
                                background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 100%)',
                                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderTop: 'none',
                                minHeight: '200px'
                            }}
                            wrapLongLines
                            showLineNumbers
                            lineNumberStyle={{
                                color: '#6b7280',
                                fontSize: `${fontSize - 2}px`,
                                paddingRight: '16px',
                                minWidth: '40px'
                            }}
                        >
                            {code || `import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Welcome to codeBunny! 🐰
// Your code will appear here beautifully formatted`}
                        </SyntaxHighlighter>

                        {/* Floating Action Hint */}
                        {!code && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-6 text-center backdrop-blur-sm">
                                    <div className="text-purple-400 text-2xl mb-2">✨</div>
                                    <p className="text-purple-300 text-sm font-medium">Start typing to see the magic!</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
/**/ 