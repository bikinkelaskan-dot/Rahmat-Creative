const projects = [
    {
        title: "Kamari Namuah",
        year: "2025",
        description: "Website had an unstructured appearance reflect the brand identity.",
        image: "https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/image%2014.png?updatedAt=1771081341117"
    },
    {
        title: "MetaWallet Landing Page",
        year: "2025",
        description: "Seamlessly manage your crypto assets, explore DeFi, and showcase your NFT collection",
        image: "https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/image%2024.png?updatedAt=1771081341130"
    },
    {
        title: "SmartEdu Landing Page",
        year: "2025",
        description: "SmartEdu is an innovative online learning platform designed to provide interactive, AI-driven courses",
        image: "https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/image%2025.png?updatedAt=1771081341218"
    },
    {
        title: "Freelacer Connect",
        year: "2025",
        description: "A landing page design for personal branding as a global ready UI/UX designer.",
        image: "https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/image%2014%20(3).png"
    },
    {
        title: "SkillMatch Landing Page",
        year: "2024",
        description: "His concept connects learners with their ideal learning paths and career goals using AI-based matching",
        image: "https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/image%2014%20(2).png"
    },
    {
        title: "Redesign B One Corp",
        year: "2024",
        description: "The company profile design for B One Corp showcases a modern minimalist concept with a professional layout.",
        image: "https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/image%2014%20(1).png"
    }
];

const RecentWorks = () => {
    return (
        <section id="work" className="relative w-full max-w-[1440px] mx-auto py-20 lg:py-24 flex flex-col items-center overflow-hidden">

            {/* Background Image */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-full z-0 pointer-events-none">
                <img
                    src="https://ik.imagekit.io/ad9gczgw2/Portfolio%20Rahmat/Landing%20Page%20-%20Portofolio%20Rahmat%204.png?updatedAt=1771140646241"
                    alt="Background Glow"
                    className="w-full h-full object-cover opacity-100"
                />
            </div>

            {/* Header Section */}
            <div className="relative z-10 flex flex-col items-center text-center mb-[50px] px-5">
                <div className="inline-flex items-center justify-center gap-[10px] px-[16px] lg:px-[24px] py-[12px] mb-[24px] bg-[linear-gradient(90deg,#212121_0%,#16163C_48%,#212121_100%)] rounded-[102px] border border-[#27273B]/50 shadow-[0_4px_20px_rgba(0,0,0,0.2)] cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-[#4241FE]/20 hover:outline hover:outline-1 hover:outline-[#4241FE] hover:shadow-[0_0_15px_rgba(66,65,254,0.4)]">
                    <div className="w-[10px] h-[10px] rounded-full bg-[linear-gradient(127deg,#272798_0%,#2F2EEC_54%,#272798_97%)] shadow-[0_0_8px_rgba(47,46,236,0.6)]"></div>
                    <span className="text-[#E9E9E9] text-[12px] font-normal font-space-grotesk">Recent Works</span>
                </div>

                <h2 className="text-[#F8F8F8] text-[28px] xs:text-[32px] md:text-[36px] lg:text-[42px] font-medium leading-[1.2] mb-4">
                    Projects that I have built
                </h2>

                <p className="text-[#8F8F8F] text-[14px] lg:text-[16px] font-normal leading-[1.5] max-w-[450px]">
                    Explore some of my favorite website designs crafted with purpose, simplicity, and detail.
                </p>
            </div>

            {/* Marquee Container */}
            <div className="relative z-10 w-full overflow-hidden py-[30px] -my-[30px] mt-[-10px]">
                {/* Shadow overlays for fade effect */}
                <div className="absolute left-0 top-0 bottom-0 w-[50px] md:w-[150px] bg-gradient-to-r from-background to-transparent z-20 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-[50px] md:w-[150px] bg-gradient-to-l from-background to-transparent z-20 pointer-events-none"></div>

                <div className="flex gap-[28px] animate-[scrollRecentWorks_40s_linear_infinite] hover:[animation-play-state:paused] w-max px-[28px]">
                    {/* Render projects twice for infinite loop */}
                    {[...projects, ...projects].map((project, idx) => (
                        <div key={idx} className="relative w-[554px] h-[452px] bg-[#181818] rounded-[24px] overflow-hidden border border-[#C5C5FC] shrink-0 group transition-all duration-300 cursor-pointer hover:scale-105 hover:bg-[#4241FE]/10 hover:border-[#4241FE] hover:shadow-[0_0_15px_rgba(66,65,254,0.3)]">
                            {/* Blur Blob */}
                            <div className="absolute w-[132px] h-[132px] left-[211px] top-[206px] bg-[#4A4ACF] shadow-[52px_52px_52px_#4A4ACF] rounded-full blur-[26px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            {/* Image Container */}
                            <div className="absolute w-[506px] h-[307px] left-[24px] top-[24px] overflow-hidden rounded-[16px] bg-[#D9D9D9]">
                                {/* Placeholder BG */}
                                <div className="absolute w-[336px] h-[248px] left-0 top-0 bg-[#D9D9D9] rounded-[16px]"></div>

                                {/* Image - Rotated */}
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="absolute w-[557px] h-[418px] left-[-20.14px] top-[-29.59px] rotate-[2deg] origin-top-left object-cover transition-transform duration-500 group-hover:scale-105"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute w-[507px] h-[73px] left-[-1px] top-[236px] bg-[linear-gradient(180deg,rgba(24,24,24,0)_7%,#181818_100%)]"></div>

                                {/* View Button */}
                                <div className="absolute left-[50%] -translate-x-1/2 bottom-[20px] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 px-4 py-2 bg-black/80 backdrop-blur-[1.9px] rounded-[8px] flex justify-center items-center gap-1 z-10 border border-white/10 cursor-pointer">
                                    <span className="text-[#E4E4E9] text-[12px] font-normal font-space-grotesk text-right">View</span>
                                    <div className="w-4 h-4 relative rotate-90 origin-center overflow-hidden">
                                        <div className="absolute w-[3.33px] h-[6.67px] left-[6.67px] top-[4.67px] border-r-[1.5px] border-b-[1.5px] border-[#ECECF4]"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Title */}
                            <div className="absolute left-[29px] top-[353px] text-white text-[20px] font-medium font-space-grotesk leading-[25.4px]">
                                {project.title}
                            </div>

                            {/* Year Badge */}
                            <div className="absolute left-[458px] top-[354px] px-4 py-2 bg-[#212121] rounded-[8px] flex justify-center items-center">
                                <span className="text-[#5C5C6A] text-[16px] font-normal leading-[20.32px] text-right">{project.year}</span>
                            </div>

                            {/* Description */}
                            <div className="absolute left-[29px] top-[389px] w-[429px] text-[#818191] text-[14px] font-normal font-space-grotesk leading-[17.78px] line-clamp-2">
                                {project.description}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* View More Button */}
            <div className="relative z-10 mt-16 group cursor-pointer">
                {/* Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[50px] bg-[#4241FE] blur-[30px] rounded-full opacity-50 group-hover:opacity-80 transition-opacity duration-300"></div>

                <a href="#" className="relative flex items-center justify-center gap-2 px-8 py-3.5 bg-[#4241FE] rounded-full text-white text-sm font-medium transition-all duration-300 hover:bg-[#3534d9] hover:shadow-[0_0_20px_rgba(66,65,254,0.4)]">
                    View More
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18L15 12L9 6" />
                    </svg>
                </a>
            </div>

        </section>
    );
};

export default RecentWorks;
