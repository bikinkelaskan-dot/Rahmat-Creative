const Hero = () => {
    return (
        <section id="home" className="relative w-full max-w-[1440px] mx-auto pt-[211px] md:pt-[215px] lg:pt-[219px] min-h-[600px] md:min-h-[700px] lg:min-h-[750px] flex justify-center items-start overflow-hidden mb-[10px] sm:mb-[15px] md:mb-5 lg:mb-0">

            {/* Background Image - Scaled up to act as section background */}
            <div className="absolute left-1/2 -translate-x-1/2 w-full max-w-[1440px] z-0 pointer-events-none flex justify-center items-center 
                      bottom-0">
                <img
                    src="https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/Ellipse%202.png"
                    alt="Hero Background Glow"
                    className="w-full h-auto object-contain opacity-80 scale-[2.8] sm:scale-[2] lg:scale-[1.2] translate-y-[25%]"
                />
            </div>

            <div className="w-[90%] md:w-[90%] lg:w-full max-w-[900px] lg:max-w-[953.05px] h-full relative">

                {/* Headlines */}
                <div className="w-full lg:w-[773px] absolute left-0 lg:left-[103px] top-[60px] lg:top-[59px] flex flex-col justify-start items-center gap-[6px] z-[2]">
                    <h1 className="w-full text-center text-white text-[24px] xs:text-[28px] sm:text-[36px] md:text-[52px] lg:text-[72px] font-medium leading-[32px] xs:leading-[38px] sm:leading-[46px] md:leading-[62px] lg:leading-[84.31px] whitespace-nowrap m-0">
                        Hi, I&apos;m Rahmat Hidayat
                    </h1>
                    <div className="w-full lg:w-[773px] h-[40px] xs:h-[45px] sm:h-[65px] lg:h-[97px] relative overflow-hidden">
                        <div className="hero-subtitle-wrapper w-full absolute flex flex-col justify-start items-start gap-[8px] xs:gap-[7px] sm:gap-[19px] lg:gap-[13px]">
                            {['Creative UI/UX', 'Logo Designer', 'Social Media Content', 'Graphic Designer', 'Creative UI/UX'].map((text, i) => (
                                <h2 key={i} className="w-full text-center text-[#B2B2EB] text-[24px] xs:text-[28px] sm:text-[36px] md:text-[52px] lg:text-[72px] font-medium leading-[32px] xs:leading-[38px] sm:leading-[46px] md:leading-[62px] lg:leading-[84.31px] break-words m-0">
                                    {text}
                                </h2>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Description */}
                <p className="w-[90%] xs:w-[90%] sm:w-[85%] md:w-[80%] lg:w-[445px] absolute left-1/2 -translate-x-1/2 top-[140px] xs:top-[155px] sm:top-[180px] lg:top-[258px] lg:left-[267px] lg:translate-x-0 text-center text-[#8F8F8F] text-[12px] xs:text-[13px] sm:text-[14px] lg:text-[16px] font-normal break-words z-[2] leading-relaxed tracking-wide m-0 max-w-[400px] lg:max-w-none">
                    Membantu brand dan individu menciptakan desain yang estetik, fungsional, dan mudah dipahami.
                </p>

                {/* CTA Button */}
                <a href="#work" className="absolute left-1/2 -translate-x-1/2 lg:left-[399px] lg:translate-x-0 top-[200px] xs:top-[225px] sm:top-[260px] lg:top-[340px] h-[38px] xs:h-[42px] lg:h-[52px] px-[18px] xs:px-[24px] lg:px-[24px] py-[8px] xs:py-[10px] lg:py-[12px] bg-[#4241FE] rounded-[41px] inline-flex justify-center items-center gap-[10px] text-[#E9E9E9] text-[13px] xs:text-[14px] lg:text-[16px] z-[2] transition-transform duration-200 hover:bg-[#5a59ff] hover:-translate-y-0.5">
                    <span>View My Work</span>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px] lg:w-[24px] lg:h-[24px]">
                        <path d="M10 17L15 12L10 7" stroke="#E9E9E9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </a>

                {/* Badge */}
                <div className="absolute left-1/2 -translate-x-1/2 lg:left-[399px] lg:translate-x-0 top-0 px-[8px] xs:px-[10px] lg:px-[16px] py-[6px] xs:py-[8px] lg:py-[12px] bg-[linear-gradient(90deg,#212121_0%,#2B2B74_48%,#212121_100%)] rounded-[102px] inline-flex justify-center items-center gap-[6px] xs:gap-[8px] lg:gap-[10px] z-[2] cursor-pointer transition-all duration-300 text-[#E9E9E9] text-[9px] xs:text-[10px] lg:text-[12px] hover:scale-105 hover:bg-[#4241FE]/20 hover:outline hover:outline-1 hover:outline-[#4241FE] hover:shadow-[0_0_15px_rgba(66,65,254,0.4)]">
                    <svg className="w-[7px] h-[7px] xs:w-[8px] xs:h-[8px] lg:w-[10px] lg:h-[10px]" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="badgeGradient" x1="0" y1="1.20317" x2="10" y2="8.79683" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#272798" />
                                <stop offset="0.543269" stopColor="#2F2EEC" />
                                <stop offset="0.966346" stopColor="#272798" />
                            </linearGradient>
                        </defs>
                        <circle cx="5" cy="5" r="5" fill="url(#badgeGradient)" />
                    </svg>
                    <span>AVAILABLE FOR WORK</span>
                </div>

                {/* Decorative Icons */}
                <div className="hidden xs:block absolute z-[2] animate-[floatUpDown_3s_ease-in-out_infinite] w-[32px] h-[32px] sm:w-[40px] sm:h-[40px] lg:w-[60px] lg:h-[60px] right-[5%] lg:left-[880px] lg:right-auto top-[140px] sm:top-[180px] lg:top-[301px]">
                    <img src="https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/kilat.svg" alt="Icon Kilat" className="w-full h-full object-contain" />
                </div>
                <div className="hidden xs:block absolute z-[2] animate-[floatUpDown_3s_ease-in-out_infinite] w-[32px] h-[32px] sm:w-[40px] sm:h-[40px] lg:w-[60px] lg:h-[60px] left-[5%] lg:left-[20px] top-[30px] sm:top-[50px] lg:top-[27px] delay-[1500ms]">
                    <img src="https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/neraca.svg" alt="Icon Neraca" className="w-full h-full object-contain" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
