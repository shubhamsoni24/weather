import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="flex justify-between items-center w-full">
            <div className="flex items-center gap-3">
                <svg
                    className="w-8 h-8 text-brand-red"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    xmlns="http://www.w3.org/2000/svg"
                >
                   <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                   <path d="M12 8v4" />
                   <path d="M12 16h.01" />
                </svg>
                <h1 className="text-2xl font-bold text-brand-light tracking-wider">
                    Chroma Weather
                </h1>
            </div>
        </header>
    );
}