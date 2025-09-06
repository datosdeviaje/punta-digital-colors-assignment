'use client';

export const Header = () => {
  return (
    <>
      <style jsx>{`
        @keyframes slideDown {
          from {
            transform: translateY(-100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .animated-text {
          background: linear-gradient(
            90deg,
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
          background-size: 200% 100%;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: slideDown 1s ease-out, colorShift 3s linear infinite;
        }
        
        @keyframes colorShift {
          0% {
            background-position: 0% 0%;
          }
          100% {
            background-position: 200% 0%;
          }
        }
      `}</style>
      
      <h1 className="text-7xl font-bold text-center text-white mb-10 animated-text">
        Color Search
      </h1>
    </>
  );
}
