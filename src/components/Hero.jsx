import { Link } from 'react-router-dom';
import heroImage from '../assets/hero.png';

export default function Hero() {
    return (
        <section className="relative bg-[#F4F7F5] pt-[85px] transition-colors duration-200 dark:bg-[#071624]">
            <div className="mx-auto grid w-[90%] grid-cols-1 items-center gap-[35px] pb-[75px] lg:grid-cols-[1fr_0.9fr] lg:gap-[70px]">

                {/* Hero text */}
                <div>
                    <div className="mb-6 flex items-center gap-2.5 text-[11px] font-extrabold tracking-[1.5px] text-[#176B5B] dark:text-emerald-400">
                        <span className="h-2 w-2 rounded-full bg-[#48BFA3]"></span>
                        YOUR NEXT CHAPTER STARTS HERE
                    </div>

                    <h1 className="max-w-[600px] tracking-wide font-extrabold text-[45px] leading-[1.12] tracking-[-2px] text-[#102A43] lg:text-[clamp(42px,5vw,65px)] lg:tracking-wide dark:text-[#F2F7FA]">
                        Your future is full of
                        <span className="text-[#176B5B] dark:text-emerald-400"> possibilities.</span>
                    </h1>

                    <p className="mb-[30px] mt-[25px] max-w-[470px] text-base leading-relaxed text-[#718096] dark:text-[#9CB3C9]">
                        Discover courses, scholarships and programmes
                        designed to help you learn, grow and achieve more.
                    </p>

                    <div className="flex items-center gap-7">
                        <Link
                            to="/explore"
                            className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#176B5B] px-[23px] py-[13px] text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#102A43] dark:hover:bg-[#153652]"
                        >
                            Explore opportunities
                            <span>→</span>
                        </Link>
                    </div>
                </div>

                {/* Hero image */}
                <div className="relative p-[15px]">
                    <div >
                        <img
                            src={heroImage}
                            alt="Students working together and learning"
                            className="h-full w-full object-cover object-center"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}