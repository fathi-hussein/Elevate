import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  BookmarkCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Search,
  Trash2,
  NotebookPen,
  Sparkles,
} from 'lucide-react';

const STORAGE_KEY = 'elevate_my_learning_v1';
const GOAL_STORAGE_KEY = 'elevate_weekly_goal_v1';

const STATUS_BADGES = {
  Completed:
    'bg-[#E6F5F0] text-green dark:bg-emerald-500/15 dark:text-emerald-300',
  'In Progress':
    'bg-[#E8F0FF] text-[#3157C8] dark:bg-sky-500/15 dark:text-sky-300',
  'Not Started':
    'bg-light-bg text-muted dark:bg-[#153652] dark:text-[#9CB3C9]',
};

export default function MyLearning() {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to empty list if storage is unavailable
    }
    return [];
  });

  const [goalState, setGoalState] = useState(() => {
    try {
      const raw = localStorage.getItem(GOAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (
          typeof parsed.weeklyGoalHours === 'number' &&
          typeof parsed.completedHours === 'number'
        ) {
          return parsed;
        }
      }
    } catch {
      // Fallback if localStorage is unavailable
    }
    return { weeklyGoalHours: 8, completedHours: 0 };
  });

  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { weeklyGoalHours, completedHours } = goalState;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(GOAL_STORAGE_KEY, JSON.stringify(goalState));
    } catch {
      // Ignore storage quota errors
    }
  }, [goalState]);

  const stats = useMemo(() => {
    const total = items.length;
    const inProgress = items.filter((i) => i.status === 'In Progress').length;
    const completed = items.filter((i) => i.status === 'Completed').length;
    const goalPercent =
      weeklyGoalHours > 0
        ? Math.min(100, Math.round((completedHours / weeklyGoalHours) * 100))
        : 0;

    return { total, inProgress, completed, goalPercent };
  }, [items, completedHours, weeklyGoalHours]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesStatus =
        statusFilter === 'All' || item.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const title = item.title || item.name || '';
      const matchesSearch =
        !q ||
        title.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q) ||
        item.notes?.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [items, statusFilter, searchQuery]);

  const handleStatusChange = (id, nextStatus) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );
  };

  const handleNotesChange = (id, nextNotes) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, notes: nextNotes } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleLogHalfHour = () => {
    setGoalState((prev) => ({
      ...prev,
      completedHours: Math.min(
        prev.weeklyGoalHours + 20,
        Number((prev.completedHours + 0.5).toFixed(1))
      ),
    }));
  };

  const handleResetHours = () => {
    setGoalState((prev) => ({
      ...prev,
      completedHours: 0,
    }));
  };

  return (
    <div className="font-body text-[#243B53] dark:bg-[#0B2033] dark:text-[#F2F7FA]">
      {/* A. Header Section */}
      <section className="bg-light-bg pt-[60px] pb-[60px] md:pt-[85px] dark:bg-[#071624]">
        <div className="mx-auto w-[min(1160px,90%)]">
          <div className="mb-6 flex items-center gap-[10px] text-[11px] font-extrabold tracking-[1.5px] text-green dark:text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-mint" />
            PERSONAL WORKSPACE
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="max-w-[680px] font-heading text-[37px] leading-[1.12] font-extrabold tracking-[-2px] text-navy sm:text-[45px] md:text-[clamp(42px,5vw,60px)] md:tracking-[-3px] dark:text-[#F2F7FA]">
                My <span className="text-green dark:text-emerald-400">Learning</span> Hub
              </h1>
              <p className="mt-4 max-w-[540px] text-[16px] leading-[1.6] text-muted dark:text-[#9CB3C9]">
                Track saved courses and documentation, update your study
                progress, and keep quick notes as you build project readiness.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/explore"
                className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-green px-[22px] py-[13px] text-[14px] font-bold text-white transition duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-navy dark:hover:bg-[#153652]"
              >
                <Sparkles size={16} /> Browse More Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* B. Stats & Weekly Goal Strip */}
      <section className="mx-auto -mt-7 w-[min(1160px,90%)]">
        <div className="grid grid-cols-1 gap-4 rounded-[14px] border border-border bg-white p-5 shadow-[0_15px_45px_rgba(16,42,67,0.08)] sm:grid-cols-2 lg:grid-cols-4 dark:border-[#1B3B56] dark:bg-[#102B42] dark:shadow-[0_15px_45px_rgba(0,0,0,0.35)]">
          <div className="rounded-[12px] bg-light-bg p-4 dark:bg-[#0B2033]">
            <div className="flex items-center justify-between text-xs font-bold text-muted dark:text-[#9CB3C9]">
              <span>SAVED ITEMS</span>
              <BookmarkCheck size={16} className="text-green dark:text-emerald-400" />
            </div>
            <p className="mt-2 font-heading text-[28px] font-extrabold text-navy dark:text-[#F2F7FA]">
              {stats.total}
            </p>
          </div>

          <div className="rounded-[12px] bg-light-bg p-4 dark:bg-[#0B2033]">
            <div className="flex items-center justify-between text-xs font-bold text-muted dark:text-[#9CB3C9]">
              <span>IN PROGRESS</span>
              <Clock size={16} className="text-[#3157C8] dark:text-sky-400" />
            </div>
            <p className="mt-2 font-heading text-[28px] font-extrabold text-navy dark:text-[#F2F7FA]">
              {stats.inProgress}
            </p>
          </div>

          <div className="rounded-[12px] bg-light-bg p-4 dark:bg-[#0B2033]">
            <div className="flex items-center justify-between text-xs font-bold text-muted dark:text-[#9CB3C9]">
              <span>COMPLETED</span>
              <CheckCircle2 size={16} className="text-green dark:text-emerald-400" />
            </div>
            <p className="mt-2 font-heading text-[28px] font-extrabold text-navy dark:text-[#F2F7FA]">
              {stats.completed}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-[12px] bg-light-bg p-4 dark:bg-[#0B2033]">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-muted dark:text-[#9CB3C9]">
                <span>WEEKLY STUDY GOAL</span>
                <span className="whitespace-nowrap text-green dark:text-emerald-400">
                  {completedHours}h / {weeklyGoalHours}h
                </span>
              </div>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white dark:bg-[#153652]">
                <div
                  className="h-full rounded-full bg-green transition-all duration-300 dark:bg-emerald-400"
                  style={{ width: `${stats.goalPercent}%` }}
                />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-muted dark:text-[#9CB3C9]">
                {stats.goalPercent}% reached
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleLogHalfHour}
                  className="cursor-pointer rounded-[6px] border border-border bg-white px-2.5 py-1 text-[11px] font-bold text-green transition hover:border-mint hover:text-navy dark:border-[#1B3B56] dark:bg-[#153652] dark:text-emerald-300 dark:hover:border-emerald-400/50 dark:hover:text-[#F2F7FA]"
                >
                  +30m
                </button>
                {completedHours > 0 && (
                  <button
                    type="button"
                    onClick={handleResetHours}
                    title="Reset logged hours"
                    className="cursor-pointer rounded-[6px] border border-border bg-white px-2 py-1 text-[11px] font-semibold text-muted transition hover:border-mint hover:text-navy dark:border-[#1B3B56] dark:bg-[#153652] dark:text-[#9CB3C9] dark:hover:border-emerald-400/50 dark:hover:text-[#F2F7FA]"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Filter Tabs & Search */}
      <section className="py-[55px] md:py-[75px] dark:bg-[#0B2033]">
        <div className="mx-auto w-[min(1160px,90%)]">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2">
              {['All', 'In Progress', 'Completed', 'Not Started'].map((tab) => {
                const active = statusFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setStatusFilter(tab)}
                    className={`cursor-pointer rounded-[8px] px-4 py-2 text-[13px] font-bold transition ${
                      active
                        ? 'bg-green text-white dark:bg-emerald-500 dark:text-[#071624]'
                        : 'border border-border bg-white text-muted hover:border-mint hover:text-navy dark:border-[#1B3B56] dark:bg-[#102B42] dark:text-[#9CB3C9] dark:hover:border-emerald-400/50 dark:hover:text-[#F2F7FA]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="flex w-full items-center gap-3 rounded-[10px] border border-border bg-white px-3.5 py-2.5 md:w-[300px] dark:border-[#1B3B56] dark:bg-[#102B42]">
              <Search size={18} className="shrink-0 text-green dark:text-emerald-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search saved resources or notes..."
                className="w-full bg-transparent text-[13px] font-medium text-navy outline-none placeholder:text-[#9AA8B5] dark:text-[#F2F7FA] dark:placeholder:text-[#6E88A3]"
              />
            </div>
          </div>

          {/* D. Saved Learning Items Grid */}
          {filteredItems.length === 0 ? (
            <div className="rounded-[14px] border border-border bg-white px-6 py-14 text-center dark:border-[#1B3B56] dark:bg-[#102B42]">
              <h2 className="font-heading text-[20px] font-bold text-navy dark:text-[#F2F7FA]">
                {items.length === 0
                  ? 'No saved resources yet'
                  : 'No matching items in My Learning'}
              </h2>
              <p className="mx-auto mt-2 max-w-[420px] text-[14px] text-muted dark:text-[#9CB3C9]">
                {items.length === 0
                  ? 'Head to Explore and click Save on any course, bootcamp, internship, or scholarship to add it here.'
                  : 'Try clearing your search or switching status filters, or head to Explore to save new learning resources.'}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setStatusFilter('All');
                      setSearchQuery('');
                    }}
                    className="cursor-pointer rounded-[8px] border border-border bg-light-bg px-4 py-2.5 text-[13px] font-bold text-navy transition hover:border-mint dark:border-[#1B3B56] dark:bg-[#153652] dark:text-[#F2F7FA]"
                  >
                    Clear Filters
                  </button>
                )}
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-2 rounded-[8px] bg-green px-5 py-2.5 text-[13px] font-bold text-white transition hover:bg-navy dark:hover:bg-[#153652]"
                >
                  Go to Explore
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                const displayTitle = item.title || item.name || 'Untitled Resource';
                const displayPricing = item.pricingType || item.pricing || 'Free';
                const displayLink = item.url || item.link || '#';

                return (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-[14px] border border-border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(16,42,67,0.07)] dark:border-[#1B3B56] dark:bg-[#102B42] dark:hover:shadow-[0_12px_35px_rgba(0,0,0,0.35)]"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-green dark:text-emerald-400">
                          {item.category}
                        </span>
                        <span
                          className={`rounded-[4px] px-2.5 py-1 text-[10px] font-bold ${
                            STATUS_BADGES[item.status] || STATUS_BADGES['Not Started']
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <h2 className="font-heading text-[18px] leading-[1.4] font-bold text-navy dark:text-[#F2F7FA]">
                        {displayTitle}
                      </h2>

                      {item.provider && (
                        <p className="mt-1 text-[12px] font-medium text-muted dark:text-[#9CB3C9]">
                          {item.provider}
                        </p>
                      )}

                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.difficulty && (
                          <span className="rounded-[4px] bg-light-bg px-2 py-1 text-[10px] font-semibold text-muted dark:bg-[#153652] dark:text-[#9CB3C9]">
                            {item.difficulty}
                          </span>
                        )}
                        {item.type && (
                          <span className="rounded-[4px] bg-light-bg px-2 py-1 text-[10px] font-semibold text-muted dark:bg-[#153652] dark:text-[#9CB3C9]">
                            {item.type}
                          </span>
                        )}
                        <span className="rounded-[4px] bg-light-bg px-2 py-1 text-[10px] font-semibold text-muted dark:bg-[#153652] dark:text-[#9CB3C9]">
                          {displayPricing}
                        </span>
                      </div>

                      {(item.priceLabel || item.location || item.deadline) && (
                        <dl className="mt-3 space-y-1 border-t border-border pt-2.5 text-[11px] dark:border-[#1B3B56]">
                          {item.priceLabel && (
                            <div className="flex justify-between gap-2">
                              <dt className="text-muted dark:text-[#9CB3C9]">Price</dt>
                              <dd className="font-semibold text-navy dark:text-[#F2F7FA]">{item.priceLabel}</dd>
                            </div>
                          )}
                          {item.location && (
                            <div className="flex justify-between gap-2">
                              <dt className="text-muted dark:text-[#9CB3C9]">Location</dt>
                              <dd className="font-semibold text-navy dark:text-[#F2F7FA]">{item.location}</dd>
                            </div>
                          )}
                          {item.deadline && (
                            <div className="flex justify-between gap-2">
                              <dt className="text-muted dark:text-[#9CB3C9]">Deadline</dt>
                              <dd className="font-semibold text-navy dark:text-[#F2F7FA]">{item.deadline}</dd>
                            </div>
                          )}
                        </dl>
                      )}

                      <div className="mt-4">
                        <label
                          htmlFor={`notes-${item.id}`}
                          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-muted dark:text-[#9CB3C9]"
                        >
                          <NotebookPen size={13} className="text-green dark:text-emerald-400" />
                          Study Notes
                        </label>
                        <textarea
                          id={`notes-${item.id}`}
                          rows={2}
                          value={item.notes}
                          onChange={(e) =>
                            handleNotesChange(item.id, e.target.value)
                          }
                          placeholder="Add key takeaways or next steps..."
                          className="w-full resize-none rounded-[8px] border border-border bg-light-bg/60 p-2.5 text-[12px] leading-[1.6] text-navy outline-none transition focus:border-mint focus:bg-white dark:border-[#1B3B56] dark:bg-[#0B2033] dark:text-[#F2F7FA] dark:placeholder:text-[#6E88A3] dark:focus:border-emerald-400/60 dark:focus:bg-[#153652]"
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 dark:border-[#1B3B56]">
                      <select
                        aria-label={`Status for ${displayTitle}`}
                        value={item.status}
                        onChange={(e) =>
                          handleStatusChange(item.id, e.target.value)
                        }
                        className="cursor-pointer rounded-[6px] border border-border bg-white px-2.5 py-1.5 text-[12px] font-semibold text-navy outline-none focus:border-mint dark:border-[#1B3B56] dark:bg-[#153652] dark:text-[#F2F7FA] dark:focus:border-emerald-400/60"
                      >
                        <option value="Not Started">Not Started</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>

                      <div className="flex items-center gap-3">
                        <a
                          href={displayLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[12px] font-bold text-green hover:underline dark:text-emerald-400"
                        >
                          Open <ExternalLink size={13} />
                        </a>

                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.id)}
                          title="Remove from My Learning"
                          aria-label={`Remove ${displayTitle}`}
                          className="cursor-pointer rounded-[6px] p-1.5 text-muted transition hover:bg-light-bg hover:text-navy dark:text-[#9CB3C9] dark:hover:bg-[#153652] dark:hover:text-[#F2F7FA]"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}