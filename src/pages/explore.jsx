import { useState, useMemo, useEffect, useCallback } from 'react';
import {
  Search,
  RotateCcw,
  Compass,
  BookMarked,
  LoaderCircle,
  CircleAlert,
} from 'lucide-react';

import CategoryCard from '../components/CatergoryCard';
import ResourceCard from '../components/ResourceCard';
import { categoriesData, learningGuides } from '../data/data';

const TYPES = [
  { label: 'All Opportunities', value: 'All' },
  { label: 'Courses', value: 'Course' },
  { label: 'Bootcamps', value: 'Bootcamp' },
  { label: 'Internships', value: 'Internship' },
  { label: 'Scholarships', value: 'Scholarship' },
];

export default function Explore() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedPricing, setSelectedPricing] = useState('All');

  const [resourcesData, setResourcesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchResources = useCallback(async () => {
    const res = await fetch('/Elevate/data/resources.json');

    if (!res.ok) {
      throw new Error('Failed to load resources');
    }

    const data = await res.json();

    if (!Array.isArray(data)) {
      throw new Error('Invalid resource data');
    }

    return data;
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetchResources()
      .then((data) => {
        if (!cancelled) {
          setResourcesData(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [fetchResources]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);

    fetchResources()
      .then((data) => {
        setResourcesData(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const filteredResources = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    return resourcesData.filter((item) => {
      const title = (item.title || item.name || '').toLowerCase();
      const desc = (item.description || '').toLowerCase();
      const cat = (item.category || '').toLowerCase();
      const provider = (item.provider || '').toLowerCase();

      const matchesSearch =
        !q ||
        title.includes(q) ||
        desc.includes(q) ||
        cat.includes(q) ||
        provider.includes(q);

      const matchesType =
        selectedType === 'All' || item.type === selectedType;

      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      const matchesDifficulty =
        selectedDifficulty === 'All' ||
        item.difficulty === selectedDifficulty ||
        item.level === selectedDifficulty;

      const pricingValue = item.pricingType || item.pricing;
      const matchesPricing =
        selectedPricing === 'All' || pricingValue === selectedPricing;

      return (
        matchesSearch &&
        matchesType &&
        matchesCategory &&
        matchesDifficulty &&
        matchesPricing
      );
    });
  }, [
    searchTerm,
    selectedType,
    selectedCategory,
    selectedDifficulty,
    selectedPricing,
    resourcesData,
  ]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedType('All');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
    setSelectedPricing('All');
  };

  return (
    <div className="font-body text-[#243B53] dark:bg-[#0B2033] dark:text-[#F2F7FA]">
      {/* A. Page Introduction */}
      <section className="relative bg-light-bg pt-[60px] pb-[60px] md:pt-[85px] dark:bg-[#071624]">
        <div className="mx-auto w-[min(1160px,90%)]">
          <div className="mb-6 flex items-center gap-[10px] text-[11px] font-extrabold tracking-[1.5px] text-green dark:text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-mint" />
            CURATED LEARNING HUB
          </div>

          <h1 className="max-w-[700px] font-heading text-[37px] leading-[1.12] font-extrabold tracking-[-2px] text-navy sm:text-[45px] md:text-[clamp(42px,5vw,65px)] md:tracking-[-3px] dark:text-[#F2F7FA]">
            Explore Top <span className="text-green dark:text-emerald-400">Learning Resources</span>
          </h1>

          <p className="mt-4 max-w-[550px] text-[16px] leading-[1.6] text-muted dark:text-[#9CB3C9]">
            Discover vetted courses, documentation, tutorials, and bootcamps
            to accelerate your software engineering and tech career journey.
          </p>
        </div>
      </section>

      {/* B. Search and Filters Bar */}
      <section className="relative z-[5] mx-auto mb-[60px] w-[min(1160px,90%)]">
        <div className="flex flex-col items-stretch gap-[18px] rounded-[13px] bg-white p-5 shadow-[0_15px_45px_rgba(16,42,67,0.1)] md:flex-row md:flex-wrap md:items-center md:gap-[15px] md:p-[18px] dark:border dark:border-[#1B3B56] dark:bg-[#102B42] dark:shadow-[0_15px_45px_rgba(0,0,0,0.35)]">
          {/* Keyword Search */}
          <div className="flex min-w-[220px] flex-1 items-center gap-[13px]">
            <Search className="shrink-0 text-green dark:text-emerald-400" size={20} />
            <div className="w-full">
              <label className="block text-[9px] font-extrabold tracking-[1px] text-muted dark:text-[#9CB3C9]">
                SEARCH RESOURCES
              </label>
              <input
                type="text"
                placeholder="e.g. React, Python, Security..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent pt-1 text-[13px] font-semibold text-navy outline-none placeholder:font-normal placeholder:text-[#9AA8B5] dark:text-[#F2F7FA] dark:placeholder:text-[#6E88A3]"
              />
            </div>
          </div>

          <div className="h-[1px] w-full bg-border md:h-[45px] md:w-[1px] dark:bg-[#1B3B56]" />

          {/* Category Filter */}
          <div className="flex min-w-[160px] flex-1 items-center gap-[13px]">
            <div className="w-full">
              <label className="block text-[9px] font-extrabold tracking-[1px] text-muted dark:text-[#9CB3C9]">
                CATEGORY
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-transparent pt-1 text-[13px] font-semibold text-navy outline-none dark:bg-[#102B42] dark:text-[#F2F7FA]"
              >
                <option value="All">All Categories</option>
                {categoriesData.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="h-[1px] w-full bg-border md:h-[45px] md:w-[1px] dark:bg-[#1B3B56]" />

          {/* Difficulty Filter */}
          <div className="flex min-w-[140px] flex-1 items-center gap-[13px]">
            <div className="w-full">
              <label className="block text-[9px] font-extrabold tracking-[1px] text-muted dark:text-[#9CB3C9]">
                DIFFICULTY
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full bg-transparent pt-1 text-[13px] font-semibold text-navy outline-none dark:bg-[#102B42] dark:text-[#F2F7FA]"
              >
                <option value="All">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
              </select>
            </div>
          </div>

          <div className="h-[1px] w-full bg-border md:h-[45px] md:w-[1px] dark:bg-[#1B3B56]" />

          {/* Pricing Filter */}
          <div className="flex min-w-[120px] flex-1 items-center gap-[13px]">
            <div className="w-full">
              <label className="block text-[9px] font-extrabold tracking-[1px] text-muted dark:text-[#9CB3C9]">
                PRICING
              </label>
              <select
                value={selectedPricing}
                onChange={(e) => setSelectedPricing(e.target.value)}
                className="w-full bg-transparent pt-1 text-[13px] font-semibold text-navy outline-none dark:bg-[#102B42] dark:text-[#F2F7FA]"
              >
                <option value="All">All Pricing</option>
                <option value="Free">Free</option>
                <option value="Paid">Paid</option>
                <option value="Stipend">Stipend</option>
                <option value="Financial Aid">Financial Aid</option>
              </select>
            </div>
          </div>

          {/* Reset Button */}
          <button
            type="button"
            onClick={handleResetFilters}
            title="Reset all filters"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-border bg-white px-4 py-[10px] text-[13px] font-bold whitespace-nowrap text-green transition duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-light-bg md:w-auto dark:border-[#1B3B56] dark:bg-[#153652] dark:text-emerald-400 dark:hover:bg-[#1B3B56]"
          >
            <RotateCcw size={16} /> Reset
          </button>
        </div>
      </section>

      {/* C. Categories Section */}
      <section className="pt-5 pb-[65px] md:pb-[95px] dark:bg-[#0B2033]">
        <div className="mx-auto w-[min(1160px,90%)]">
          <div className="mb-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-[11px] font-extrabold tracking-[1.5px] text-green dark:text-emerald-400">
                DOMAINS
              </span>
              <h2 className="my-[10px] font-heading text-[clamp(26px,3vw,35px)] leading-[1.25] font-bold tracking-[-1px] text-navy dark:text-[#F2F7FA]">
                Browse by Category
              </h2>
              <p className="text-[14px] text-muted dark:text-[#9CB3C9]">
                Select a specific skill domain to quickly narrow down your
                focus.
              </p>
            </div>

            {selectedCategory !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="cursor-pointer border-none bg-transparent text-[13px] font-bold whitespace-nowrap text-green hover:underline dark:text-emerald-400"
              >
                Show All Categories →
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-[18px] lg:grid-cols-4">
            {categoriesData.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                isActive={selectedCategory === category.name}
                onSelectCategory={(catName) =>
                  setSelectedCategory((prev) =>
                    prev === catName ? 'All' : catName
                  )
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* D. Learning Resources Listing */}
      <section
        id="resources-section"
        className="bg-light-bg py-[65px] md:py-[95px] dark:bg-[#071624]"
      >
        <div className="mx-auto w-[min(1160px,90%)]">
          <div className="mb-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <span className="text-[11px] font-extrabold tracking-[1.5px] text-green dark:text-emerald-400">
                RECOMMENDED TOOLS
              </span>
              <h2 className="my-[10px] font-heading text-[clamp(26px,3vw,35px)] leading-[1.25] font-bold tracking-[-1px] text-navy dark:text-[#F2F7FA]">
                Learning Resources ({filteredResources.length})
              </h2>
              <p className="text-[14px] text-muted dark:text-[#9CB3C9]">
                Handpicked courses, bootcamps, internships, and scholarships
                matching your filters.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter by opportunity type"
              className="inline-flex flex-wrap items-center gap-1 rounded-[10px] border border-border bg-white p-1 dark:border-[#1B3B56] dark:bg-[#102B42]"
            >
              {TYPES.map((tab) => {
                const isActive = selectedType === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedType(tab.value)}
                    className={`cursor-pointer rounded-[8px] px-3.5 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? 'bg-navy text-white dark:bg-emerald-500 dark:text-[#071624]'
                        : 'text-muted hover:text-navy dark:text-[#9CB3C9] dark:hover:text-[#F2F7FA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {loading ? (
            <div className="rounded-[14px] border border-border bg-white px-5 py-[60px] text-center dark:border-[#1B3B56] dark:bg-[#102B42]">
              <LoaderCircle
                size={32}
                className="mx-auto mb-4 animate-spin text-green dark:text-emerald-400"
              />
              <p className="mx-auto mb-5 max-w-[400px] text-[14px] text-muted dark:text-[#9CB3C9]">
                Loading...
              </p>
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-[14px] border border-border bg-white px-5 py-[60px] text-center dark:border-[#1B3B56] dark:bg-[#102B42]"
            >
              <CircleAlert size={48} className="mx-auto mb-4 text-green dark:text-emerald-400" />
              <h3 className="mb-2 font-heading text-[20px] font-bold text-navy dark:text-[#F2F7FA]">
                Unable to load resources
              </h3>
              <p className="mx-auto mb-5 max-w-[400px] text-[14px] text-muted dark:text-[#9CB3C9]">
                Something went wrong while loading resources. Please try again.
              </p>
              <button
                type="button"
                onClick={handleRetry}
                disabled={loading}
                className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-[8px] bg-green px-[23px] py-[13px] text-[14px] font-bold text-white transition duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-navy disabled:cursor-not-allowed disabled:bg-[#A9B7C4]"
              >
                <RotateCcw size={16} /> Try Again
              </button>
            </div>
          ) : resourcesData.length === 0 ? (
            <div className="rounded-[14px] border border-border bg-white px-5 py-[60px] text-center dark:border-[#1B3B56] dark:bg-[#102B42]">
              <Compass size={48} className="mx-auto mb-4 text-green dark:text-emerald-400" />
              <h3 className="mb-2 font-heading text-[20px] font-bold text-navy dark:text-[#F2F7FA]">
                No resource available
              </h3>
              <p className="mx-auto mb-5 max-w-[400px] text-[14px] text-muted dark:text-[#9CB3C9]">
                There are currently no learning resources available. Please
                check back later.
              </p>
            </div>
          ) : filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredResources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          ) : (
            <div className="rounded-[14px] border border-border bg-white px-5 py-[60px] text-center dark:border-[#1B3B56] dark:bg-[#102B42]">
              <Compass size={48} className="mx-auto mb-4 text-green dark:text-emerald-400" />
              <h3 className="mb-2 font-heading text-[20px] font-bold text-navy dark:text-[#F2F7FA]">
                No resources found
              </h3>
              <p className="mx-auto mb-5 max-w-[400px] text-[14px] text-muted dark:text-[#9CB3C9]">
                We couldn&apos;t find any learning resources matching your
                current search or filter combination.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-[8px] bg-green px-[23px] py-[13px] text-[14px] font-bold text-white transition duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-navy"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* E. Learning Guides Section */}
      <section className="py-[65px] md:py-[95px] dark:bg-[#0B2033]">
        <div className="mx-auto w-[min(1160px,90%)]">
          <div className="mx-auto mb-[55px] max-w-[600px] text-center">
            <span className="text-[11px] font-extrabold tracking-[1.5px] text-green dark:text-emerald-400">
              STRUCTURED PATHS
            </span>
            <h2 className="my-[10px] font-heading text-[clamp(26px,3vw,35px)] leading-[1.25] font-bold tracking-[-1px] text-navy dark:text-[#F2F7FA]">
              Recommended Learning Guides
            </h2>
            <p className="text-[14px] text-muted dark:text-[#9CB3C9]">
              Follow structured multi-week roadmaps designed to take you from
              fundamentals to project-ready confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[25px] md:grid-cols-2 lg:grid-cols-3">
            {learningGuides.map((guide) => (
              <a
                href={guide.link}
                key={guide.id}
                target="_blank"
                rel="noopener noreferrer"
                className="block no-underline"
              >
                <div className="relative h-full rounded-[14px] bg-light-bg p-[30px] transition duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(16,42,67,0.07)] dark:border dark:border-[#1B3B56] dark:bg-[#102B42] dark:hover:shadow-[0_12px_35px_rgba(0,0,0,0.35)]">
                  <div className="absolute top-5 right-[25px] text-[35px] font-extrabold text-[#EDF2EF] dark:text-[#153652]">
                    0{guide.id + 1}
                  </div>

                  <div className="mb-[22px] grid h-[52px] w-[52px] place-items-center rounded-[12px] bg-[#E6F5F0] text-[25px] text-green dark:bg-[#153652] dark:text-emerald-400">
                    <BookMarked size={24} />
                  </div>

                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-green dark:text-emerald-400">
                      {guide.time}
                    </span>

                    <span className="rounded-[4px] bg-white px-2 py-[2px] text-[10px] text-muted dark:bg-[#153652] dark:text-[#9CB3C9]">
                      {guide.level}
                    </span>
                  </div>

                  <h3 className="mb-[10px] font-heading text-[17px] font-bold text-navy dark:text-[#F2F7FA]">
                    {guide.title}
                  </h3>
                  <p className="text-[13px] leading-[1.8] text-muted dark:text-[#9CB3C9]">
                    {guide.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}