
import { useEffect, useState } from "react";

const colors = [
    "#304FFE",
    "#FF1E56",
    "#7C3AED",
    "#0891B2",
    "#EA580C",
    "#0F766E",
];

export default function PortfolioPrePreloader() {
    const [bgColor, setBgColor] = useState("#304FFE");
    const [isLoading, setIsLoading] = useState(true);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Random background on every refresh
        const randomColor =
            colors[Math.floor(Math.random() * colors.length)];

        setBgColor(randomColor);

        // Minimum loading screen duration
        const startTime = Date.now();
        const minimumTime = 1200;

        const finishLoading = () => {
            const elapsed = Date.now() - startTime;
            const remaining = Math.max(0, minimumTime - elapsed);

            setTimeout(() => {
                setIsLoading(false);

                setTimeout(() => {
                    setIsVisible(false);
                }, 700);
            }, remaining);
        };

        if (document.readyState === "complete") {
            finishLoading();
        } else {
            window.addEventListener("load", finishLoading, {
                once: true,
            });
        }

        return () => {
            window.removeEventListener("load", finishLoading);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div
            className={`fixed inset-0 z-9999 flex items-center justify-center transition-opacity duration-700 ${
                isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            style={{ backgroundColor: bgColor }}
        >
            {/* Dot Pattern */}
            <div
                className="absolute inset-0 opacity-[0.12]"
                style={{
                    backgroundImage: `radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)`,
                    backgroundSize: "8px 8px",
                }}
            />

            {/* Loader */}
            <div className="relative flex items-center justify-center">

                {/* Rotating Text */}
                <svg
                    viewBox="0 0 200 200"
                    className="w-40 h-40 animate-spin-slow"
                >
                    <defs>
                        <path
                            id="circlePath"
                            d="M 100,100 m -65,0 a 65,65 0 1,1 130,0 a 65,65 0 1,1 -130,0"
                        />
                    </defs>

                    <text
                        fill="white"
                        fontSize="13"
                        fontWeight="800"
                        letterSpacing="5"
                    >
                        <textPath href="#circlePath">
                            NOW LOADING • NOW LOADING •
                        </textPath>
                    </text>
                </svg>

                {/* Center Loading Icon */}
                <div className="absolute flex items-center justify-center">
                    <div className="relative w-3 h-3">
                        <span className="absolute inset-0 bg-white rounded-full animate-ping opacity-70" />
                        <span className="absolute inset-0 bg-white rounded-full" />
                    </div>
                </div>

            </div>

            {/* Bottom Label */}
            <div className="absolute flex flex-col items-center gap-2 bottom-10">
                <span className="text-white text-[10px] tracking-[0.4em] font-mono uppercase">
                    Please Wait
                </span>

                <div className="w-24 overflow-hidden h-2px bg-white/20">
                    <div className="w-1/2 h-full bg-white animate-loading-bar" />
                </div>
            </div>
        </div>
    );
}
