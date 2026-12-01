import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { TREATMENTS, type BookableService, type TreatmentCategory } from '../data/spaData';
import { filterTreatments, formatCurrency, formatDuration } from '../utils/booking';
import { SafeImage } from './SafeImage';

interface TreatmentsSectionProps {
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
  onInspectProtocol: (service: BookableService) => void;
}

const FILTER_OPTIONS: { id: TreatmentCategory; label: string }[] = [
  { id: 'all', label: 'All Treatments' },
  { id: 'bodywork', label: 'Bodywork' },
  { id: 'facials', label: 'Facials' },
  { id: 'bathhouse', label: 'Bathhouse' },
];

export function TreatmentsSection({
  selectedServiceId,
  onSelectService,
  onInspectProtocol,
}: TreatmentsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('all');

  const visibleTreatments = filterTreatments(TREATMENTS, activeCategory);
  const featuredTreatments = visibleTreatments.filter((t) => t.featured && t.image);
  const editorialTreatments = visibleTreatments.filter((t) => !t.featured || !t.image);

  return (
    <section id="treatments" className="scroll-mt-20 py-20 sm:py-28 bg-[#F4F7F7]">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-[580px]">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#586563] uppercase mb-2.5">
              Treatments &amp; Manual Therapy
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#181F1D]">
              Slow bodywork. <span className="text-[#8B9A9B]">Quiet restoration.</span>
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter treatments by category"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#E6EFEF] rounded-full self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(option.id)}
                  className={`px-4 py-2 text-[13px] font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#181F1D] shadow-[0_2px_8px_rgba(24,35,33,0.08)]'
                      : 'text-[#586563] hover:text-[#181F1D]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {featuredTreatments.length > 0 && (
          <div
            data-testid="featured-treatments-grid"
            className={`grid grid-cols-1 ${
              featuredTreatments.length === 2 ? 'lg:grid-cols-12' : 'lg:grid-cols-1'
            } gap-8 mb-10`}
          >
            {featuredTreatments.map((item, idx) => {
              const isSelected = selectedServiceId === item.id;
              const isSingleFeatured = featuredTreatments.length === 1;
              const colSpan =
                featuredTreatments.length === 2
                  ? idx === 0
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5'
                  : 'lg:col-span-12';

              return (
                <article
                  key={item.id}
                  className={`${colSpan} bg-[#FFFFFF] border border-[#DAE3E4] rounded-[20px] overflow-hidden shadow-[0_12px_32px_rgba(24,35,33,0.04)] ${
                    isSingleFeatured
                      ? 'grid grid-cols-1 lg:grid-cols-12 items-stretch'
                      : 'flex flex-col'
                  }`}
                >
                  <div
                    className={`${
                      isSingleFeatured
                        ? 'lg:col-span-6 h-[260px] sm:h-[320px] lg:h-full lg:min-h-[340px]'
                        : 'h-[260px] sm:h-[310px] lg:h-[340px] w-full'
                    } overflow-hidden bg-[#E6EFEF]`}
                  >
                    <SafeImage
                      src={item.image ?? ''}
                      alt={item.imageAlt ?? item.name}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div
                    className={`${
                      isSingleFeatured ? 'lg:col-span-6' : 'flex-1'
                    } p-6 sm:p-8 flex flex-col justify-between`}
                  >
                    <div>
                      <div className="text-[13px] text-[#586563] mb-2.5 flex flex-wrap items-center gap-2">
                        <span>{item.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{formatDuration(item.durationMinutes)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums font-semibold text-[#181F1D]">
                          {formatCurrency(item.price)}
                        </span>
                      </div>

                      <h3 className="font-display text-[24px] sm:text-[26px] font-bold tracking-[-0.025em] leading-snug text-[#181F1D] mb-3">
                        {item.name}
                      </h3>

                      <p className="text-[15px] leading-[1.62] text-[#586563] mb-6">
                        {item.summary}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-[#E6EFEF] flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onInspectProtocol(item)}
                        aria-label={`View protocol for ${item.name}`}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#181F1D] hover:text-[#DF593B] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>View Protocol</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectService(item.id)}
                        aria-label={`Select ${item.name} for reservation`}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#181F1D] text-white'
                            : 'bg-[#EEF4F4] text-[#181F1D] hover:bg-[#181F1D] hover:text-white'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#77BC35]" aria-hidden="true" />
                            <span>Selected for Visit</span>
                          </>
                        ) : (
                          <>
                            <span>Select Treatment</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#DF593B]" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {editorialTreatments.length > 0 && (
          <div
            data-testid="editorial-treatments-list"
            className="bg-[#FFFFFF] border border-[#DAE3E4] rounded-[20px] px-6 sm:px-8 divide-y divide-[#E6EFEF]"
          >
            {editorialTreatments.map((item) => {
              const isSelected = selectedServiceId === item.id;
              return (
                <article
                  key={item.id}
                  className="py-6 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-center"
                >
                  <div className="lg:col-span-4">
                    <div className="text-[13px] text-[#586563] mb-1">
                      <span>{item.categoryLabel}</span>
                      <span className="mx-2 text-[#9AA9AA]" aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatDuration(item.durationMinutes)}</span>
                    </div>
                    <h3 className="font-display text-[20px] font-bold tracking-[-0.02em] leading-snug text-[#181F1D]">
                      {item.name}
                    </h3>
                  </div>

                  <p className="lg:col-span-5 text-[14.5px] leading-[1.6] text-[#586563]">
                    {item.summary}
                  </p>

                  <div className="lg:col-span-3 flex flex-wrap lg:flex-nowrap items-center lg:justify-end gap-4">
                    <span className="font-display text-[17px] font-bold text-[#181F1D] tabular-nums shrink-0">
                      {formatCurrency(item.price)}
                    </span>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => onInspectProtocol(item)}
                        aria-label={`View protocol for ${item.name}`}
                        className="text-[13px] font-semibold text-[#586563] hover:text-[#181F1D] underline-offset-4 hover:underline transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Protocol
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectService(item.id)}
                        aria-label={`Select ${item.name} for reservation`}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#181F1D] text-white'
                            : 'border border-[#DAE3E4] bg-[#F4F7F7] text-[#181F1D] hover:bg-[#181F1D] hover:text-white hover:border-[#181F1D]'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#77BC35]" aria-hidden="true" />}
                        <span>{isSelected ? 'Selected' : 'Select'}</span>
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
  );
}
