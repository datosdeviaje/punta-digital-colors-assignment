interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export const SearchBar = ({ value, onChange }: SearchBarProps) => {
    return (
        <div className="w-full max-w-lg mx-auto">
            <div className="relative p-1 rounded-full animated-border">
                <input
                    type="text"
                    placeholder="Search colors..."
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full px-4 py-3 text-gray-700 bg-white border-0 rounded-full hover:shadow-lg focus:outline-none focus:ring-0 transition-all duration-200 placeholder-gray-400"
                />
            </div>
            <style jsx>{`
                .animated-border {
                    background: conic-gradient(
                        from var(--angle, 0deg), 
                        #3b82f6, 
                        #8b5cf6, 
                        #ec4899, 
                        #ef4444, 
                        #f97316, 
                        #eab308, 
                        #22c55e, 
                        #06b6d4, 
                        #3b82f6
                    );
                    animation: rotate 3s linear infinite;
                }
                
                @keyframes rotate {
                    0% {
                        --angle: 0deg;
                    }
                    100% {
                        --angle: 360deg;
                    }
                }
                
                @property --angle {
                    syntax: '<angle>';
                    initial-value: 0deg;
                    inherits: false;
                }
            `}</style>
        </div>
    );
}
