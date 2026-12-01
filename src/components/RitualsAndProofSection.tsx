import { ArrowRight, Check } from 'lucide-react';
import { GUEST_REFLECTIONS, RITUALS } from '../data/spaData';
import { formatCurrency, formatDuration } from '../utils/booking';
import { SafeImage } from './SafeImage';

interface RitualsAndProofSectionProps {
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
}

export function RitualsAndProofSection({
  selectedServiceId,
  onSelectService,
}: RitualsAndProofSectionProps) {
  return (
    <section id="rituals" className="scroll-mt-20 py-20 sm:py-28 bg-[#F4F7F7]">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        <div className="max-w-[620px] mb-12">
          <p className="text-[12px] font-semibold tracking-[0.06em] text-[#586563] uppercase mb-2.5">
            Half-Day Rituals
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#181F1D]">
            Thermal bathing &amp; manual therapy.{' '}
            <span className="text-[#8B9A9B]">One continuous stay.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {RITUALS.map((ritual) => {
            const isSelected = selectedServiceId === ritual.id;
            return (
              <article
                key={ritual.id}
                className="bg-[#FFFFFF] border border-[#DAE3E4] rounded-[20px] overflow-hidden shadow-[0_12px_32px_rgba(24,35,33,0.04)] flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#E6EFEF]">
                  <SafeImage
                    src={ritual.image ?? ''}
                    alt={ritual.imageAlt ?? ritual.name}
                    fallbackTitle={ritual.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="text-[13px] text-[#586563] mb-2 flex flex-wrap items-center gap-2">
                      <span>{ritual.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatDuration(ritual.durationMinutes)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-semibold text-[#181F1D]">
                        {formatCurrency(ritual.price)}
                      </span>
                    </div>

                    <h3 className="font-display text-[25px] font-bold tracking-[-0.025em] leading-snug text-[#181F1D] mb-3">
                      {ritual.name}
                    </h3>

                    <p className="text-[15px] leading-[1.62] text-[#586563] mb-6">
                      {ritual.summary}
                    </p>

                    <ol className="space-y-3 border-t border-[#E6EFEF] pt-5 mb-7">
                      {ritual.protocolSteps.map((step, index) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-[14px] leading-[1.55] text-[#181F1D]"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#EEF4F4] text-[#181F1D] font-display text-[11px] font-bold tabular-nums inline-flex items-center justify-center shrink-0 mt-0.5">
                            0{index + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E6EFEF]">
                    <span className="text-[13px] text-[#586563]">
                      Includes robe, linen &amp; herbal tea
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectService(ritual.id)}
                      aria-label={`Select ${ritual.name} for reservation`}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#181F1D] text-white'
                          : 'bg-[#181F1D] text-white hover:bg-[#2B3732]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-4 h-4 text-[#77BC35]" aria-hidden="true" />
                          <span>Selected for Visit</span>
                        </>
                      ) : (
                        <>
                          <span>Select Ritual</span>
                          <ArrowRight className="w-4 h-4 text-[#DF593B]" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="border-t border-[#DAE3E4] pt-14">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-10">
            <h3 className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.03em] text-[#181F1D]">
              Notes from recent guests
            </h3>
            <p className="text-[13px] text-[#586563]">
              Verified post-visit feedback · 94% return within 90 days
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {GUEST_REFLECTIONS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between p-6 sm:p-7 rounded-[18px] bg-[#FFFFFF] border border-[#DAE3E4]"
              >
                <blockquote className="text-[15px] leading-[1.65] text-[#181F1D] mb-6">
                  “{item.quote}”
                </blockquote>
                <figcaption className="text-[13px] pt-4 border-t border-[#E6EFEF]">
                  <div className="font-semibold text-[#181F1D]">{item.guestName}</div>
                  <div className="text-[#586563] mt-0.5">
                    {item.role}
                    <span className="mx-1.5 text-[#9AA9AA]" aria-hidden="true">·</span>
                    <span>{item.serviceAttended}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
