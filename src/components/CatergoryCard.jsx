import * as Icons from 'lucide-react';

const COLOR_STYLES = {
  'green-icon':
    'bg-[#E5F4EE] text-[#176B5B] dark:bg-emerald-500/15 dark:text-emerald-300',
  'blue-icon':
    'bg-[#E8F0FF] text-[#3157C8] dark:bg-sky-500/15 dark:text-sky-300',
  'orange-icon':
    'bg-[#FFF0E5] text-[#D77B37] dark:bg-amber-500/15 dark:text-amber-300',
  'purple-icon':
    'bg-[#F0EAFE] text-[#805AD5] dark:bg-violet-500/15 dark:text-violet-300',
};

export default function CategoryCard({ category, isActive, onSelectCategory }) {
  const IconComponent = Icons[category.iconName] || Icons.Compass;
  const iconStyle = COLOR_STYLES[category.colorClass] || COLOR_STYLES['green-icon'];

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectCategory(category.name);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      onClick={() => onSelectCategory(category.name)}
      onKeyDown={handleKeyDown}
      className={`cursor-pointer rounded-[14px] border px-[23px] py-[27px] transition duration-300 ease-in-out ${
        isActive
          ? '-translate-y-1 border-2 border-green bg-[#F2FAF7] shadow-[0_12px_35px_rgba(16,42,67,0.07)] dark:border-emerald-400 dark:bg-[#153652] dark:shadow-[0_12px_35px_rgba(0,0,0,0.35)]'
          : 'border-border bg-white hover:-translate-y-[7px] hover:border-mint hover:shadow-[0_12px_35px_rgba(16,42,67,0.07)] dark:border-[#1B3B56] dark:bg-[#102B42] dark:hover:border-emerald-400/60 dark:hover:bg-[#153652] dark:hover:shadow-[0_12px_35px_rgba(0,0,0,0.35)]'
      }`}
    >
      <div
        className={`mb-[22px] grid h-[49px] w-[49px] place-items-center rounded-[12px] text-[24px] ${iconStyle}`}
      >
        <IconComponent size={24} />
      </div>

      <h3 className="mb-[9px] font-heading text-[16px] font-bold text-navy dark:text-[#F2F7FA]">
        {category.name}
      </h3>

      <p className="text-[12px] leading-[1.8] text-muted md:min-h-[66px] dark:text-[#9CB3C9]">
        {category.description}
      </p>

      <span
        className={`mt-[18px] inline-block text-[12px] font-bold ${
          isActive
            ? 'text-navy dark:text-emerald-300'
            : 'text-green dark:text-emerald-400'
        }`}
      >
        {isActive ? 'Selected (Click to clear)' : 'Explore Resources →'}
      </span>
    </div>
  );
}