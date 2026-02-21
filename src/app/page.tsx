import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import RecentWorks from "@/components/RecentWorks";
import ServicesHeader from "@/components/ServicesHeader";
import ServicesShowcase from "@/components/ServicesShowcase";
import About from "@/components/About";
import WorkedWith from "@/components/WorkedWith";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
    return (
        <div className="font-space-grotesk bg-background text-text min-h-screen w-full max-w-[1440px] mx-auto relative overflow-x-hidden">
            <Navbar />
            <Hero />
            <Portfolio />
            <ServicesHeader />
            <ServicesShowcase />
            <About />
            <RecentWorks />
            <WorkedWith />
            <Footer />
            <BackToTop />
        </div>
    );
}
