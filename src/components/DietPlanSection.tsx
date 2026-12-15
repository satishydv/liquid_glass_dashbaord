import React from 'react';
import { DietPlanItem } from '../data/fitnessData';

interface DietPlanSectionProps {
  plans: DietPlanItem[];
  activeDayId: string;
  onSelectDay: (id: string) => void;
  onOpenDietModal: (id?: string) => void;
  searchQuery?: string;
}

export const DietPlanSection: React.FC<DietPlanSectionProps> = ({
  plans,
  activeDayId,
  onSelectDay,
  onOpenDietModal,
  searchQuery = '',
}) => {
  const q = searchQuery.trim().toLowerCase();
  const filteredPlans = q
    ? plans.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.dayLabel.toLowerCase().includes(q) ||
          p.meals.some((m) => m.name.toLowerCase().includes(q))
      )
    : plans;

  const visiblePlans = filteredPlans.length > 0 ? filteredPlans : plans;

  return (
    <section aria-labelledby="diet-plan-heading">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="w-[2.5px] h-[22px] rounded-full bg-[#E88B53]"
          />
          <h2
            id="diet-plan-heading"
            className="text-[18px] font-semibold tracking-tight text-neutral-900 dark:text-white"
          >
            Diet Plan
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onOpenDietModal(activeDayId)}
          className="text-[12px] font-medium text-neutral-500 dark:text-[#CFCFCF] hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          view all
        </button>
      </div>

      {/* 3 Horizontal Diet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {visiblePlans.map((plan) => {
          const isActive = plan.id === activeDayId;
          const isSearchMatch =
            q.length > 0 &&
            (plan.title.toLowerCase().includes(q) ||
              plan.dayLabel.toLowerCase().includes(q));

          return (
            <div
              key={plan.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectDay(plan.id)}
              onDoubleClick={() => onOpenDietModal(plan.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectDay(plan.id);
                }
              }}
              className={`rounded-[20px] px-4 py-3.5 transition-all duration-200 flex items-center justify-between gap-2.5 cursor-pointer min-h-[122px] group ${
                isActive
                  ? 'liquid-glass-amber bg-[#FFF3E6] dark:bg-transparent'
                  : 'liquid-glass liquid-glass-elevated bg-white dark:bg-transparent'
              } ${isSearchMatch ? 'ring-2 ring-[#E88B53]' : ''}`}
            >
              {/* Left Text + Day Button */}
              <div className="flex flex-col justify-between h-full min-w-0 flex-1 py-0.5">
                <div>
                  <h3 className="text-[13.5px] font-semibold text-neutral-900 dark:text-white leading-snug truncate">
                    {plan.title}
                  </h3>
                  <p className="text-[10.5px] text-neutral-600 dark:text-[#B8B8B8] leading-[1.45] mt-1.5 line-clamp-2">
                    {plan.description}
                  </p>
                </div>

                <div className="mt-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectDay(plan.id);
                      onOpenDietModal(plan.id);
                    }}
                    className="liquid-glass-pill-blue inline-flex items-center justify-center rounded-full text-white text-[10.5px] font-semibold px-3.5 py-1 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {plan.dayLabel}
                  </button>
                </div>
              </div>

              {/* Right Circular Bowl Photo */}
              <div className="w-[82px] h-[82px] rounded-full overflow-hidden shrink-0 ring-1 ring-black/10 dark:ring-white/15 shadow-md bg-neutral-800">
                <img
                  src={plan.image}
                  alt={`${plan.title} meal bowl`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.38] transition-transform duration-300 group-hover:scale-[1.44]"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
