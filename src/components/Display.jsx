import React, { useEffect, useRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Display = ({ input, result, history }) => {
    const inputRef = useRef(null);

    // Auto-scroll to end of input
    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.scrollLeft = inputRef.current.scrollWidth;
        }
    }, [input]);

    return (
        <div className="flex flex-col items-end justify-center w-full h-40 p-8 mb-6 rounded-3xl bg-[#2A2D3E] shadow-2xl border border-white/5 relative overflow-hidden">
            {/* Subtle History */}
            <div className="absolute top-4 right-8 text-gray-500 text-xs font-medium tracking-wider uppercase opacity-60">
                {history}
            </div>

            {/* Main Input Area */}
            <div
                ref={inputRef}
                className="w-full overflow-x-auto no-scrollbar text-right flex items-center justify-end"
            >
                <span className={cn(
                    "font-display font-light text-white tracking-tight flex items-center",
                    input.length > 10 ? "text-4xl" : "text-6xl"
                )}>
                    {input || "0"}
                    {/* Blinking Cursor */}
                    <span className="w-[2px] h-10 bg-indigo-400 ml-1 animate-pulse" />
                </span>
            </div>

            {/* Result Preview (Subtle) */}
            <div className={cn(
                "text-gray-400 font-light transition-all duration-300 h-8 flex items-center mt-2",
                result ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            )}>
                <span className="text-2xl">= {result}</span>
            </div>
        </div>
    );
};

export default Display;
