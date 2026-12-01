import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { SANCTUARY_TOUR_STOPS } from '../data/spaData';
import { SafeImage } from './SafeImage';

interface SanctuaryTourModalProps {
  open: boolean;
  onClose: () => void;
  onReserveClick: () => void;
}

export function SanctuaryTourModal({
  open,
  onClose,
  onReserveClick,
}: SanctuaryTourModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % SANCTUARY_TOUR_STOPS.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) => (prev - 1 + SANCTUARY_TOUR_STOPS.length) % SANCTUARY_TOUR_STOPS.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const stop = SANCTUARY_TOUR_STOPS[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141A18]/65 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sanctuary-tour-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[760px] max-h-[90vh] overflow-y-auto bg-[#FFFFFF] rounded-[20px] shadow-2xl border border-[#DAE3E4] overflow-hidden"
      >
        <div className="relative aspect-[16/9] w-full bg-[#18201D]">
          <SafeImage
            src={stop.image}
            alt={stop.imageAlt}
            fallbackTitle={stop.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close bathhouse tour"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-[#181F1D] hover:bg-white shadow-md inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-white">
            <div>
              <p className="text-[12px] font-mono text-white/80 mb-1 tabular-nums">
                Stop {stop.step} of 0{SANCTUARY_TOUR_STOPS.length} · {stop.temperature} ·{' '}
                {stop.duration}
              </p>
              <h3
                id="sanctuary-tour-title"
                className="text-[24px] sm:text-[28px] font-bold tracking-[-0.025em] leading-tight"
              >
                {stop.title}
              </h3>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-[15px] leading-[1.65] text-[#586563] mb-6">{stop.description}</p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#DAE3E4]">
            <div className="flex items-center gap-2" role="group" aria-label="Tour stops">
              {SANCTUARY_TOUR_STOPS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={idx === activeIndex}
                  aria-label={`View stop ${item.step}: ${item.title}`}
                  className={`w-9 h-9 rounded-full text-[12px] font-semibold tabular-nums transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-[#181F1D] text-white'
                      : 'bg-[#EEF3F4] text-[#586563] hover:text-[#181F1D]'
                  }`}
                >
                  {item.step}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (prev) => (prev - 1 + SANCTUARY_TOUR_STOPS.length) % SANCTUARY_TOUR_STOPS.length
                  )
                }
                aria-label="Previous stop"
                className="w-10 h-10 rounded-full border border-[#DAE3E4] text-[#181F1D] hover:bg-[#F4F7F7] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % SANCTUARY_TOUR_STOPS.length)
                }
                aria-label="Next stop"
                className="w-10 h-10 rounded-full border border-[#DAE3E4] text-[#181F1D] hover:bg-[#F4F7F7] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReserveClick();
                }}
                className="ml-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181F1D] hover:bg-[#293531] text-white text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Reserve Visit</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#DF593B]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
