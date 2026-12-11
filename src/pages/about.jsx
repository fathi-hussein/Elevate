import { Link } from 'react-router-dom';
import { Compass, MessageSquareQuote, Target, ExternalLink } from 'lucide-react';

const COMPANION_TOOLS = [
  {
    id: 'pathfinder',
    name: 'Pathfinder',
    badge: 'Career Exploration',
    description:
      'Explore different careers and opportunities before committing to one if you are not sure which path you want to pursue yet.',
    href: 'https://pathfinder-blond-pi.vercel.app/',
    cta: 'Open Pathfinder',
    Icon: Compass,
  },
  {
    id: 'study-buddy',
    name: 'Study Buddy',
    badge: 'Q&A Support',
    description:
      'Ask questions whenever you get stuck while learning and get clear explanations without losing momentum.',
    href: 'https://ai-study-buddy-blue.vercel.app/',
    cta: 'Open Study Buddy',
    Icon: MessageSquareQuote,
  },
  {
    id: 'focus-board',
    name: 'Focus Board',
    badge: 'Daily Consistency',
    description:
      'Stay consistent with your daily study sessions, tasks, and long-term momentum.',
    href: 'https://focus-board-one-nu.vercel.app/',
    cta: 'Open Focus Board',
    Icon: Target,
  },
];

export default function About() {
  return (
    <div className="font-body text-[#243B53] dark:bg-[#0B2033] dark:text-[#F2F7FA]">
      {/* A. Header Section */}
      <section className="bg-light-bg pt-[60px] pb-[60px] md:pt-[85px] dark:bg-[#071624]">
        <div className="mx-auto w-[min(1160px,90%)]">
          <div className="mb-6 flex items-center gap-[10px] text-[11px] font-extrabold tracking-[1.5px] text-green dark:text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-mint" />
            ABOUT ELEVATE
          </div>

          <h1 className="max-w-[700px] font-heading text-[37px] leading-[1.12] font-extrabold tracking-[-2px] text-navy sm:text-[45px] md:text-[clamp(42px,5vw,60px)] md:tracking-[-3px] dark:text-[#F2F7FA]">
            Built to Help You <span className="text-green dark:text-emerald-400">Learn &amp; Grow</span>
          </h1>

          <p className="mt-4 max-w-[580px] text-[16px] leading-[1.7] text-muted dark:text-[#9CB3C9]">
            Elevate brings together curated learning resources and practical
            companion tools so you can explore career paths, unblock yourself
            when stuck, and stay consistent every day.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              to="/explore"
              className="inline-flex items-center justify-center rounded-[8px] bg-green px-[22px] py-[13px] text-[14px] font-bold text-white transition duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-navy dark:hover:bg-[#153652]"
            >
              Explore Resources
            </Link>
            <Link
              to="/my-learning"
              className="inline-flex items-center justify-center rounded-[8px] border border-border bg-white px-[22px] py-[13px] text-[14px] font-bold text-navy transition duration-300 ease-in-out hover:-translate-y-0.5 hover:border-mint dark:border-[#1B3B56] dark:bg-[#102B42] dark:text-[#F2F7FA] dark:hover:border-emerald-400/60"
            >
              Go to My Learning
            </Link>
          </div>
        </div>
      </section>

      {/* B. Companion Tools Grid */}
      <section className="py-[65px] md:py-[90px] dark:bg-[#0B2033]">
        <div className="mx-auto w-[min(1160px,90%)]">
          <div className="mb-10 max-w-[600px]">
            <span className="text-[11px] font-extrabold tracking-[1.5px] text-green dark:text-emerald-400">
              COMPANION APPS
            </span>
            <h2 className="my-[10px] font-heading text-[clamp(26px,3vw,35px)] leading-[1.25] font-bold tracking-[-1px] text-navy dark:text-[#F2F7FA]">
              Tools for Every Stage of Your Journey
            </h2>
            <p className="text-[14px] text-muted dark:text-[#9CB3C9]">
              Switch between career discovery, instant study help, and daily
              consistency tracking whenever you need them.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMPANION_TOOLS.map(({ id, name, badge, description, href, cta, Icon }) => (
              <div
                key={id}
                className="flex flex-col justify-between rounded-[14px] border border-border bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(16,42,67,0.07)] dark:border-[#1B3B56] dark:bg-[#102B42] dark:hover:shadow-[0_12px_35px_rgba(0,0,0,0.35)]"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <div className="grid h-[48px] w-[48px] place-items-center rounded-[12px] bg-[#E6F5F0] text-green dark:bg-[#153652] dark:text-emerald-400">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-[4px] bg-light-bg px-2.5 py-1 text-[10px] font-bold text-green dark:bg-[#153652] dark:text-emerald-300">
                      {badge}
                    </span>
                  </div>

                  <h3 className="font-heading text-[20px] font-bold text-navy dark:text-[#F2F7FA]">
                    {name}
                  </h3>

                  <p className="mt-2.5 text-[13px] leading-[1.8] text-muted dark:text-[#9CB3C9]">
                    {description}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4 dark:border-[#1B3B56]">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-bold text-green transition hover:text-navy dark:text-emerald-400 dark:hover:text-[#F2F7FA]"
                  >
                    {cta} <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}