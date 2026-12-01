import { useState } from 'react';
import { THERMAL_STAGES } from '../data/spaData';
import { SafeImage } from './SafeImage';

export function ThermalCircuitSection() {
  const [activeStageId, setActiveStageId] = useState<string>(THERMAL_STAGES[0].id);
  const activeStage =
    THERMAL_STAGES.find((stage) => stage.id === activeStageId) ?? THERMAL_STAGES[0];

  return (
    <section
      id="circuit"
      className="scroll-mt-20 py-20 sm:py-28 bg-[#18201D] text-[#F2F6F5]"
      aria-labelledby="thermal-circuit-heading"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        <div className="max-w-[640px] mb-12 sm:mb-16">
          <p className="text-[12px] font-semibold tracking-[0.06em] text-[#A2B4AE] uppercase mb-3">
            The Contrast Hydrotherapy Sequence
          </p>
          <h2
            id="thermal-circuit-heading"
            className="font-display text-[clamp(2rem,3.4vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#FFFFFF] mb-4"
          >
            Three deliberate stages. <span className="text-[#859A93]">Repeated unhurriedly.</span>
          </h2>
          <p className="text-[15px] leading-[1.68] tracking-[0.01em] text-[#C4D0CC]">
            Move from dry cedar heat to cold basalt immersion and horizontal stillness. Two to three
            cycles quiet sympathetic tension far more effectively than heat alone.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div role="group" aria-label="Thermal circuit stages" className="space-y-3">
              {THERMAL_STAGES.map((stage) => {
                const isActive = stage.id === activeStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveStageId(stage.id)}
                    className={`w-full text-left p-5 sm:p-6 rounded-[18px] border transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#222D28] border-[#668475] text-[#FFFFFF]'
                        : 'bg-[#1D2623]/60 border-[#2D3834] text-[#C4D0CC] hover:border-[#4B5D56] hover:text-[#FFFFFF]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <span className="inline-flex items-center gap-3 font-display text-[20px] font-bold tracking-[-0.02em]">
                        <span
                          className={`w-8 h-8 rounded-full text-[12px] font-bold tabular-nums inline-flex items-center justify-center shrink-0 ${
                            isActive
                              ? 'bg-[#FFFFFF] text-[#18201D]'
                              : 'bg-[#2B3732] text-[#C4D0CC]'
                          }`}
                        >
                          {stage.index}
                        </span>
                        <span>{stage.title}</span>
                      </span>
                      <span className="font-mono text-[13px] text-[#C4D0CC] tabular-nums whitespace-nowrap shrink-0">
                        {stage.temperatureC}°C / {stage.temperatureF}°F
                      </span>
                    </div>

                    <p className="pl-11 text-[13px] text-[#A8B7B1] tracking-[0.01em]">
                      <span>{stage.spaceName}</span>
                      <span className="mx-2 text-[#64736D]" aria-hidden="true">·</span>
                      <span className="tabular-nums">{stage.recommendedMinutes}</span>
                    </p>
                  </button>
                );
              })}
            </div>

            <div
              data-testid="active-circuit-detail"
              className="mt-2 pt-6 border-t border-[#2D3834] space-y-3"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[13px] font-semibold text-[#FFFFFF]">
                  {activeStage.spaceName}
                </span>
                <span className="font-mono text-[13px] text-[#9ED16A] tabular-nums">
                  {activeStage.temperatureC}°C ({activeStage.temperatureF}°F) ·{' '}
                  {activeStage.recommendedMinutes}
                </span>
              </div>
              <p className="text-[15px] leading-[1.65] tracking-[0.01em] text-[#D7E0DD]">
                {activeStage.summary}
              </p>
              <p className="text-[13px] leading-[1.6] tracking-[0.01em] text-[#A2B3AC]">
                Physiological response: {activeStage.physiologicalNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="w-full h-[300px] sm:h-[420px] lg:h-full lg:min-h-[480px] overflow-hidden rounded-[20px] bg-[#1E2724]">
              <SafeImage
                src={activeStage.image}
                alt={activeStage.imageAlt}
                fallbackTitle={activeStage.spaceName}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
