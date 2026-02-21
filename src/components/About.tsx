const About = () => {
    return (
        <section id="about" className="flex flex-col items-center text-center py-[60px] lg:py-[100px] px-5 max-w-[1062px] mx-auto relative">

            {/* Background Image */}
            <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none overflow-hidden">
                <img
                    src="https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/Landing%20Page%20-%20Portofolio%20Rahmat%203.png"
                    alt="About Background"
                    className="w-full h-full object-cover opacity-60"
                />
            </div>

            {/* Content wrapper relative to sit above BG */}
            <div className="relative z-[2] flex flex-col items-center w-full">

                {/* Badge */}
                <div className="inline-flex items-center justify-center gap-[10px] px-4 py-3 bg-[linear-gradient(90deg,#212121_0%,#16163C_48%,#212121_100%)] rounded-[102px] cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-[#4241FE]/20 hover:outline hover:outline-1 hover:outline-[#4241FE] hover:shadow-[0_0_15px_rgba(66,65,254,0.4)]">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="5" cy="5" r="5" fill="url(#paint0_linear_1_466)" />
                        <defs>
                            <linearGradient id="paint0_linear_1_466" x1="0" y1="1.20317" x2="10" y2="8.79683" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#272798" />
                                <stop offset="0.543269" stopColor="#2F2EEC" />
                                <stop offset="0.966346" stopColor="#272798" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <span className="text-[#E9E9E9] text-xs font-normal">About Me</span>
                </div>

                {/* Headline */}
                <h2 className="text-[28px] md:text-[42px] font-medium leading-[1.3] my-[30px] md:my-[40px] mb-[40px] md:mb-[60px] max-w-[980px]">
                    <span className="text-white font-medium">I&apos;m Rahmat Hidayat, a graphic and UI/UX designer from Indonesia.</span>
                    <span className="text-[#BFBFBF] font-normal"> I create meaningful digital experiences and study Visual Communication Design at ISI Padang Panjang.</span>
                </h2>

                {/* Stats */}
                <div className="flex flex-col md:flex-row justify-center gap-6 flex-wrap w-full items-stretch md:items-center">
                    <div className="bg-[#181818] border border-[#27273B] rounded-xl px-[25px] py-[19px] text-[#F8F8F8] text-[20px] font-medium whitespace-nowrap transition-all duration-300 cursor-pointer hover:scale-105 hover:bg-[#4241FE]/10 hover:border-[#4241FE] hover:shadow-[0_0_15px_rgba(66,65,254,0.3)]">
                        10+ Project Complete
                    </div>
                    <div className="bg-[#181818] border border-[#27273B] rounded-xl px-[25px] py-[19px] text-[#F8F8F8] text-[20px] font-medium whitespace-nowrap transition-all duration-300 cursor-pointer hover:scale-105 hover:bg-[#4241FE]/10 hover:border-[#4241FE] hover:shadow-[0_0_15px_rgba(66,65,254,0.3)]">
                        1+ Years Experience
                    </div>
                    <div className="bg-[#181818] border border-[#27273B] rounded-xl px-[25px] py-[19px] text-[#F8F8F8] text-[20px] font-medium whitespace-nowrap transition-all duration-300 cursor-pointer hover:scale-105 hover:bg-[#4241FE]/10 hover:border-[#4241FE] hover:shadow-[0_0_15px_rgba(66,65,254,0.3)]">
                        Open For Freelance
                    </div>
                </div>

                {/* Visual  (Hexagon Image) */}
                <div className="relative w-[176px] h-[195px] mt-[80px] mx-auto transition-transform duration-300 cursor-pointer hover:scale-105 group">
                    <svg width="176" height="195" viewBox="0 0 176 195" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <clipPath id="logo-mask">
                                <path d="M82.4482 2.34937C85.6308 0.550521 89.5235 0.55052 92.7061 2.34937L168.859 45.3923C172.131 47.2414 174.154 50.7087 174.154 54.4666V140.136C174.154 143.894 172.131 147.362 168.859 149.211L92.7061 192.254C89.5235 194.053 85.6308 194.053 82.4482 192.254L6.29395 149.211C3.02259 147.362 1 143.894 1 140.136V54.4666C1 50.7087 3.02258 47.2415 6.29395 45.3923L82.4482 2.34937Z" />
                            </clipPath>
                        </defs>

                        {/* Background Hexagon Fill */}
                        <path d="M82.4482 2.34937C85.6308 0.550521 89.5235 0.55052 92.7061 2.34937L168.859 45.3923C172.131 47.2414 174.154 50.7087 174.154 54.4666V140.136C174.154 143.894 172.131 147.362 168.859 149.211L92.7061 192.254C89.5235 194.053 85.6308 194.053 82.4482 192.254L6.29395 149.211C3.02259 147.362 1 143.894 1 140.136V54.4666C1 50.7087 3.02258 47.2415 6.29395 45.3923L82.4482 2.34937Z" fill="#181818" />

                        <image x="0" y="15" width="176" height="195" href="https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/gambar1%201.png?updatedAt=1771081341110" preserveAspectRatio="xMidYMid slice" clipPath="url(#logo-mask)" />

                        <path className="transition-all duration-300 group-hover:stroke-[#4241FE]" d="M82.4482 2.34937C85.6308 0.550521 89.5235 0.55052 92.7061 2.34937L168.859 45.3923C172.131 47.2414 174.154 50.7087 174.154 54.4666V140.136C174.154 143.894 172.131 147.362 168.859 149.211L92.7061 192.254C89.5235 194.053 85.6308 194.053 82.4482 192.254L6.29395 149.211C3.02259 147.362 1 143.894 1 140.136V54.4666C1 50.7087 3.02258 47.2415 6.29395 45.3923L82.4482 2.34937Z" stroke="#7474BC" strokeWidth="2" fill="none" />
                    </svg>
                </div>

            </div>
        </section>
    );
};

export default About;
