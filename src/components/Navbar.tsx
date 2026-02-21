"use client";

import { useState, useEffect, useRef } from "react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const btnRef = useRef<HTMLButtonElement>(null);

    const toggleMenu = () => setIsOpen(!isOpen);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node) &&
                btnRef.current &&
                !btnRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <nav
            className="fixed top-[43px] left-1/2 -translate-x-1/2 w-full max-w-[1440px] z-[1000] flex justify-between items-center py-5 px-5 xs:px-[20px] sm:px-[30px] lg:px-[80px]"
            role="navigation"
            aria-label="Main Navigation"
        >
            <a
                href="#home"
                className="text-[#F6F6F6] text-[15px] xs:text-[16px] md:text-[18px] lg:text-[20px] font-bold transition-all duration-300 hover:opacity-80 hover:scale-102"
            >
                Rahmat Creative
            </a>

            {/* Desktop Nav Links */}
            <ul className="hidden lg:flex items-center justify-start gap-[18px] py-[9px] pl-[10px] pr-[16px] bg-[#212121]/90 rounded-[234px] shadow-[inset_0px_2px_17.3px_rgba(154,154,154,0.04)] outline outline-1 outline-[#6565BF] -outline-offset-1 backdrop-blur-[4px]">
                {["Home", "Services", "About", "Work"].map((item) => (
                    <li key={item}>
                        <a
                            href={`#${item.toLowerCase()}`}
                            className="flex justify-center items-center px-6 py-3 rounded-[42px] text-[#F6F6F6] text-base font-normal transition-all duration-300 hover:bg-[#4241FE]/20 hover:outline hover:outline-1 hover:outline-[#4241FE] hover:shadow-[0_0_15px_rgba(66,65,254,0.4)]"
                        >
                            {item}
                        </a>
                    </li>
                ))}
            </ul>

            {/* Contact Button */}
            <a
                href="#contact"
                className="hidden lg:flex justify-center items-center h-[52px] px-6 py-3 gap-2.5 bg-[#141431] rounded-[56px] outline outline-1 outline-[#6565BF] -outline-offset-1 text-[#E9E9E9] transition-all duration-300 hover:bg-[#4241FE] hover:outline-[#4241FE] hover:shadow-[0_0_20px_rgba(66,65,254,0.5)]"
            >
                <div className="w-[91px] h-6 relative overflow-hidden">
                    <span className="absolute left-0 top-[3px] w-full text-right text-base font-normal whitespace-nowrap">
                        Contact Me
                    </span>
                </div>
                <div className="w-6 h-6 flex items-center justify-center">
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M10 17L15 12L10 7"
                            stroke="#E9E9E9"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
            </a>

            {/* Hamburger Button */}
            <button
                ref={btnRef}
                className={`lg:hidden flex flex-col justify-center items-center w-[26px] xs:w-[30px] h-[26px] xs:h-[30px] cursor-pointer gap-[4px] xs:gap-[5px] z-[1001]`}
                aria-label="Toggle menu"
                onClick={toggleMenu}
            >
                <span
                    className={`w-5 xs:w-6 h-0.5 bg-[#F6F6F6] rounded-[2px] transition-all duration-300 ease-in-out ${isOpen ? "rotate-45 translate-y-[5px] xs:translate-y-[6.5px]" : ""}`}
                ></span>
                <span
                    className={`w-5 xs:w-6 h-0.5 bg-[#F6F6F6] rounded-[2px] transition-all duration-300 ease-in-out ${isOpen ? "opacity-0" : "opacity-100"}`}
                ></span>
                <span
                    className={`w-5 xs:w-6 h-0.5 bg-[#F6F6F6] rounded-[2px] transition-all duration-300 ease-in-out ${isOpen ? "-rotate-45 -translate-y-[5px] xs:-translate-y-[6.5px]" : ""}`}
                ></span>
            </button>

            {/* Mobile Menu */}
            <div
                id="mobileMenu"
                ref={menuRef}
                className={`
          flex lg:hidden flex-col fixed top-[98px] xs:top-[103px] md:top-[113px] left-0 right-0 
          bg-[#010101]/98 backdrop-blur-[20px] p-4 xs:p-5 z-[999] 
          border-b border-[#6565BF]/30 transition-all duration-300 ease-out
          ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}
        `}
            >
                {["Home", "Services", "About", "Work"].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        onClick={() => setIsOpen(false)}
                        className="block py-3.5 xs:py-4 px-4 xs:px-5 text-[#F6F6F6] text-[15px] xs:text-base font-normal border-b border-white/10 text-center last:border-b-0 transition-all duration-300 hover:bg-[#4241FE]/20 hover:text-white"
                    >
                        {item}
                    </a>
                ))}
                {/* Contact Me Button in Mobile Menu */}
                <a
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className="block mt-3 py-3.5 xs:py-4 px-4 xs:px-5 text-center bg-[#4241FE] text-[#E9E9E9] text-[15px] xs:text-base font-normal rounded-[12px] transition-all duration-300 hover:bg-[#3534d9] hover:shadow-[0_0_15px_rgba(66,65,254,0.4)]"
                >
                    Contact Me
                </a>
            </div>
        </nav>
    );
};

export default Navbar;
