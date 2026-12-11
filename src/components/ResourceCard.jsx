import { useState, useEffect, useCallback } from 'react';
import { ExternalLink, Bookmark, BookmarkCheck } from 'lucide-react';

const STORAGE_KEY = 'elevate_my_learning_v1';

function readSavedItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSavedItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export default function ResourceCard({ resource }) {
  const title = resource.title ?? resource.name ?? 'Untitled Resource';
  const pricing = resource.pricingType ?? resource.pricing ?? 'Free';
  const link = resource.url ?? resource.link ?? '#';
  const itemKey = resource.id ?? title;
  const isFree = pricing === 'Free' || pricing === 'Stipend';

  const [isSaved, setIsSaved] = useState(() =>
    readSavedItems().some((item) => (item.id ?? item.title ?? item.name) === itemKey)
  );

  useEffect(() => {
    const syncFromStorage = () => {
      const exists = readSavedItems().some(
        (item) => (item.id ?? item.title ?? item.name) === itemKey
      );
      setIsSaved(exists);
    };

    syncFromStorage();
    window.addEventListener('storage', syncFromStorage);
    return () => window.removeEventListener('storage', syncFromStorage);
  }, [itemKey]);

  const handleToggleSave = useCallback(() => {
    const currentItems = readSavedItems();
    const exists = currentItems.some(
      (item) => (item.id ?? item.title ?? item.name) === itemKey
    );

    if (exists) {
      const nextItems = currentItems.filter(
        (item) => (item.id ?? item.title ?? item.name) !== itemKey
      );
      writeSavedItems(nextItems);
      setIsSaved(false);
    } else {
      const newEntry = {
        id: resource.id ?? title,
        title,
        name: title,
        provider: resource.provider ?? '',
        category: resource.category ?? 'General',
        type: resource.type ?? 'Resource',
        pricingType: pricing,
        pricing,
        priceLabel: resource.priceLabel ?? pricing,
        location: resource.location ?? 'Online / Remote',
        deadline: resource.deadline ?? 'Self-paced',
        link,
        url: link,
        status: 'Not Started',
        notes: '',
      };
      writeSavedItems([...currentItems, newEntry]);
      setIsSaved(true);
    }
  }, [itemKey, link, pricing, resource, title]);

  return (
    <div className="h-full overflow-hidden rounded-[14px] border border-transparent bg-white transition duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(16,42,67,0.07)] dark:border-[#1B3B56] dark:bg-[#102B42] dark:hover:shadow-[0_12px_35px_rgba(0,0,0,0.35)]">
      <div className="flex h-full flex-col justify-between p-[23px]">
        <div>
          <div className="mb-[13px] flex items-center justify-between gap-2 text-[10px] font-bold text-green dark:text-emerald-400">
            <span>{resource.category}</span>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-[4px] px-2 py-[2px] font-bold ${
                  isFree
                    ? 'bg-[#E6F5F0] text-green dark:bg-emerald-500/15 dark:text-emerald-300'
                    : 'bg-[#E8F0FF] text-[#3157C8] dark:bg-sky-500/15 dark:text-sky-300'
                }`}
              >
                {pricing}
              </span>

              <button
                type="button"
                onClick={handleToggleSave}
                aria-pressed={isSaved}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-[4px] border px-2 py-[2px] text-[10px] font-bold transition ${
                  isSaved
                    ? 'border-green bg-[#E6F5F0] text-green dark:border-emerald-400/50 dark:bg-emerald-500/15 dark:text-emerald-300'
                    : 'border-border bg-white text-muted hover:border-mint hover:text-navy dark:border-[#1B3B56] dark:bg-[#0B2033] dark:text-[#9CB3C9] dark:hover:border-emerald-400/50 dark:hover:text-[#F2F7FA]'
                }`}
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck size={12} /> Saved
                  </>
                ) : (
                  <>
                    <Bookmark size={12} /> Save
                  </>
                )}
              </button>
            </div>
          </div>

          <h3 className="mb-[4px] font-heading text-[17px] leading-[1.5] font-bold text-navy dark:text-[#F2F7FA]">
            {title}
          </h3>

          {resource.provider && (
            <p className="mb-[10px] text-[11px] font-medium text-muted dark:text-[#9CB3C9]">
              {resource.provider}
            </p>
          )}

          <p className="mb-4 text-[12px] leading-[1.8] text-muted dark:text-[#9CB3C9]">
            {resource.description}
          </p>

          <dl className="mb-5 space-y-1 border-t border-border pt-3 text-[11px] dark:border-[#1B3B56]">
            {resource.priceLabel && (
              <div className="flex justify-between gap-3">
                <dt className="text-muted dark:text-[#9CB3C9]">Price</dt>
                <dd className="font-semibold text-navy dark:text-[#F2F7FA]">{resource.priceLabel}</dd>
              </div>
            )}
            {resource.location && (
              <div className="flex justify-between gap-3">
                <dt className="text-muted dark:text-[#9CB3C9]">Location</dt>
                <dd className="font-semibold text-navy dark:text-[#F2F7FA]">{resource.location}</dd>
              </div>
            )}
            {resource.deadline && (
              <div className="flex justify-between gap-3">
                <dt className="text-muted dark:text-[#9CB3C9]">Deadline</dt>
                <dd className="font-semibold text-navy dark:text-[#F2F7FA]">{resource.deadline}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="mt-auto flex items-center justify-between gap-[10px] border-t border-border pt-[17px] dark:border-[#1B3B56]">
          <span className="rounded-[4px] bg-light-bg px-2 py-[3px] text-[10px] text-muted dark:bg-[#153652] dark:text-[#9CB3C9]">
            {resource.type}
          </span>

          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-bold text-green hover:underline dark:text-emerald-400"
          >
            Visit <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}