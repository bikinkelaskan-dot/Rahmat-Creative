const ServicesHeader = () => {
    return (
        <section id="services" className="flex flex-col items-center justify-center text-center px-5 pb-[30px] pt-[60px] md:pt-[80px] md:pb-[40px] mx-auto max-w-[800px] relative" aria-label="Services Header">
            <div className="inline-flex items-center justify-center gap-[6px] xs:gap-2.5 px-[8px] xs:px-4 lg:px-6 py-[6px] xs:py-3 mb-6 bg-[linear-gradient(90deg,#212121_0%,#16163C_48%,#212121_100%)] rounded-[102px] cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-[#4241FE]/20 hover:outline hover:outline-1 hover:outline-[#4241FE] hover:shadow-[0_0_15px_rgba(66,65,254,0.4)]">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="5" cy="5" r="5" fill="url(#paint0_linear_1_496)" />
                    <defs>
                        <linearGradient id="paint0_linear_1_496" x1="0" y1="1.20317" x2="10" y2="8.79683" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#272798" />
                            <stop offset="0.543269" stopColor="#2F2EEC" />
                            <stop offset="0.966346" stopColor="#272798" />
                        </linearGradient>
                    </defs>
                </svg>
                <span className="text-[#E9E9E9] text-xs font-normal">Service</span>
            </div>

            <h2 className="text-[#F8F8F8] text-[24px] xs:text-[28px] sm:text-[36px] lg:text-[52px] font-medium leading-[1.2] mb-4 lg:mb-6">
                What I Do Best
            </h2>

            <p className="text-[#8F8F8F] text-[13px] sm:text-sm lg:text-base font-normal max-w-[536px] leading-[1.5]">
                Layanan yang saya tawarkan untuk membantu membangun tampilan visual dan pengalaman digital yang lebih baik.
            </p>
        </section>
    );
};

export default ServicesHeader;
