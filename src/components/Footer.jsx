import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-[#E5EBE7] bg-[#F4F7F5] pt-[65px] pb-[25px] text-[#243B53] transition-colors duration-200 dark:border-[#1B3B56] dark:bg-[#071624] dark:text-[#F2F7FA]">
      <div className="mx-auto w-[min(1160px,90%)]">
        <div className="grid grid-cols-1 gap-[35px] pb-[55px] sm:grid-cols-2 sm:gap-x-5 sm:gap-y-[35px] lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-[45px]">
          {/* Brand info */}
          <div>
            <span className="mb-[15px] inline-block font-heading text-[29px] font-bold tracking-[-1.5px] whitespace-nowrap text-[#102A43] dark:text-[#F2F7FA]">
              elev<span className="text-[#176B5B] dark:text-emerald-400">ate</span>
            </span>
            <p className="max-w-[240px] text-[12px] leading-[1.9] text-[#718096] dark:text-[#9CB3C9]">
              Your curated learning and career discovery hub for modern software
              development and tech skills.
            </p>
          </div>

          {/* Column 1: Navigation (only links in the footer) */}
          <div className="flex flex-col gap-3">
            <h4 className="mb-2 font-heading text-[13px] font-bold text-[#102A43] dark:text-[#F2F7FA]">
              Navigation
            </h4>
            <Link
              to="/"
              className="text-[12px] text-[#718096] transition duration-200 hover:text-[#176B5B] dark:text-[#9CB3C9] dark:hover:text-emerald-400"
            >
              Home
            </Link>
            <Link
              to="/explore"
              className="text-[12px] text-[#718096] transition duration-200 hover:text-[#176B5B] dark:text-[#9CB3C9] dark:hover:text-emerald-400"
            >
              Explore Hub
            </Link>
            <Link
              to="/about"
              className="text-[12px] text-[#718096] transition duration-200 hover:text-[#176B5B] dark:text-[#9CB3C9] dark:hover:text-emerald-400"
            >
              About Us
            </Link>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col justify-between gap-[15px] border-t border-[#E5EBE7] pt-[23px] text-[11px] text-[#718096] sm:flex-row dark:border-[#1B3B56] dark:text-[#9CB3C9]">
          <p>© {new Date().getFullYear()} Elevate Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}