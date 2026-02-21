const Portfolio = () => {
    const images = [
        "https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/image%2014.png?updatedAt=1771081341117",
        "https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/image%2024.png?updatedAt=1771081341130",
        "https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/image%2025.png?updatedAt=1771081341218",
        "https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/image%2026.png?updatedAt=1771081341109"
    ];

    return (
        <section className="relative z-10 w-full max-w-[1440px] mx-auto pb-20 flex justify-center items-center mt-[-25px] xs:mt-[-30px] sm:mt-[-40px] lg:mt-0" aria-label="Portfolio Showcase">
            <div className="relative w-[95%] xs:w-[92%] sm:w-[90%] max-w-[700px] lg:max-w-[822px]">

                {/* Glowing Line SVG */}
                <div className="absolute top-[-2px] left-1/2 -translate-x-1/2 w-[70%] md:w-[60%] lg:w-[500px] h-4 z-10 pointer-events-none">
                    <svg width="100%" height="8" viewBox="0 0 500 8" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                        <g filter="url(#portfolio_glow_filter)">
                            <path d="M5 0C13.1667 0.150947 21.3333 0.295058 29.5 0.432334C111.505 1.81078 193.51 2.5 275.515 2.5C340.51 2.5 405.505 1.84232 470.5 0.526974C478.667 0.3617 486.833 0.186041 495 0C486.833 -0.186041 478.667 -0.3617 470.5 -0.526974C405.505 -1.84232 340.51 -2.5 275.515 -2.5C193.51 -2.5 111.505 -1.81078 29.5 -0.432334C21.3333 -0.295058 13.1667 -0.150947 5 0Z" fill="url(#portfolio_glow_gradient)" />
                        </g>
                        <defs>
                            <filter id="portfolio_glow_filter" x="0" y="-7.5" width="500" height="15" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                                <feGaussianBlur stdDeviation="2.5" result="effect1_foregroundBlur_1_369" />
                            </filter>
                            <linearGradient id="portfolio_glow_gradient" x1="5" y1="0.5" x2="495" y2="0.5" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#272798" />
                                <stop offset="0.499421" stopColor="#8584F3" />
                                <stop offset="1" stopColor="#272798" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                <div className="relative w-full h-[240px] xs:h-[260px] sm:h-[300px] lg:h-[416.82px] overflow-hidden rounded-[20px] lg:rounded-[29px] bg-[#010101] group">

                    {/* Window Content */}
                    <div className="absolute w-full h-full left-0 top-0 overflow-hidden rounded-[20px] lg:rounded-[29px]">

                        {/* Border Frame */}
                        <div className="absolute w-full h-full left-0 top-0 bg-[#010101] rounded-[20px] lg:rounded-[29px] border-t-4 border-l-4 border-r-4 border-[#212121] border-b-4 border-[#010101] pointer-events-none"></div>

                        {/* Marquee */}
                        <div className="portfolio-marquee absolute w-max left-0 top-[70px] xs:top-[80px] sm:top-[85px] lg:top-[108px] flex justify-start items-center gap-[10px] lg:gap-4 animate-[scrollCards_20s_linear_infinite] group-hover:[animation-play-state:paused]">
                            <div className="flex gap-[10px] lg:gap-4">
                                {/* Set 1 */}
                                {images.map((src, i) => (
                                    <article key={i} className="flex-shrink-0 w-[100px] xs:w-[120px] sm:w-[140px] lg:w-[211px] h-[75px] xs:h-[90px] sm:h-[100px] lg:h-[148px] bg-[#171717] overflow-hidden rounded-[8px] lg:rounded-xl">
                                        <img src={src} alt={`Project ${i + 1}`} className="w-full h-full object-cover" />
                                    </article>
                                ))}
                                {/* Set 2 (Duplicate) */}
                                {images.map((src, i) => (
                                    <article key={`dup-${i}`} className="flex-shrink-0 w-[100px] xs:w-[120px] sm:w-[140px] lg:w-[211px] h-[75px] xs:h-[90px] sm:h-[100px] lg:h-[148px] bg-[#171717] overflow-hidden rounded-[8px] lg:rounded-xl">
                                        <img src={src} alt={`Project ${i + 1}`} className="w-full h-full object-cover" />
                                    </article>
                                ))}
                            </div>
                        </div>

                        {/* Center Focus Frame */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-[35px] lg:top-[70px] w-[90px] xs:w-[110px] sm:w-[130px] lg:w-[196px] h-[120px] xs:h-[140px] sm:h-[160px] lg:h-[231px] bg-[#121212] rounded-[12px] lg:rounded-[20px] border-[2px] xs:border-[3px] lg:border-4 border-[#5E5E75] z-[2] overflow-hidden transition-all duration-300 cursor-pointer hover:scale-105 hover:border-[#4241FE] hover:shadow-[0_0_20px_rgba(66,65,254,0.5)]">
                            <img src="https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/gambar1%201.png?updatedAt=1771081341110" alt="Profile Rahmat" className="w-full h-full object-cover" />
                        </div>

                    </div>

                    {/* Fade Overlays */}
                    <div className="absolute w-[50px] xs:w-[80px] sm:w-[100px] h-full left-0 top-0 bg-[linear-gradient(to_right,#010101_0%,rgba(1,1,1,0)_100%)] z-[3] pointer-events-none"></div>
                    <div className="absolute w-[50px] xs:w-[80px] sm:w-[100px] h-full right-0 top-0 bg-[linear-gradient(to_left,#010101_0%,rgba(1,1,1,0)_100%)] z-[3] pointer-events-none"></div>
                    <div className="absolute w-full h-[50px] xs:h-[80px] sm:h-[100px] left-0 bottom-0 bg-[linear-gradient(to_top,#010101_0%,rgba(1,1,1,0)_100%)] z-[3] pointer-events-none"></div>

                </div>
            </div>
        </section>
    );
};

export default Portfolio;
