import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { BookableService } from '../data/spaData';
import { formatCurrency, formatDuration } from '../utils/booking';

interface TreatmentProtocolModalProps {
  service: BookableService | null;
  onClose: () => void;
  onSelectService: (serviceId: string) => void;
}

export function TreatmentProtocolModal({
  service,
  onClose,
  onSelectService,
}: TreatmentProtocolModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!service) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141A18]/65 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="protocol-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[600px] max-h-[90vh] overflow-y-auto bg-[#FFFFFF] border border-[#DAE3E4] rounded-[20px] p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E6EFEF]">
          <div>
            <p className="text-[13px] text-[#586563] mb-1.5">
              <span>{service.categoryLabel}</span>
              <span className="mx-2 text-[#9AA9AA]" aria-hidden="true">·</span>
              <span className="tabular-nums">{formatDuration(service.durationMinutes)}</span>
              <span className="mx-2 text-[#9AA9AA]" aria-hidden="true">·</span>
              <span className="tabular-nums font-semibold text-[#181F1D]">
                {formatCurrency(service.price)}
              </span>
            </p>
            <h3
              id="protocol-modal-title"
              className="font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.025em] leading-tight text-[#181F1D]"
            >
              {service.name}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close treatment protocol"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#586563] hover:text-[#181F1D] hover:bg-[#EEF4F4] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-5 text-[15px] leading-[1.65] text-[#586563]">{service.summary}</p>

        <div className="mt-6">
          <h4 className="text-[13px] font-bold text-[#181F1D] mb-3">Session Sequence</h4>
          <ol className="space-y-3">
            {service.protocolSteps.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#181F1D]"
              >
                <span className="w-6 h-6 rounded-full bg-[#EEF4F4] text-[#181F1D] font-display text-[11px] font-bold tabular-nums inline-flex items-center justify-center shrink-0 mt-0.5">
                  0{index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 pt-5 border-t border-[#E6EFEF] grid grid-cols-1 sm:grid-cols-2 gap-5 text-[13px]">
          <div>
            <div className="font-semibold text-[#181F1D] mb-1">Botanical Preparations</div>
            <p className="text-[#586563] leading-relaxed">{service.botanicals}</p>
          </div>
          <div>
            <div className="font-semibold text-[#181F1D] mb-1">Before You Arrive</div>
            <p className="text-[#586563] leading-relaxed">{service.contraindicationNote}</p>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#E6EFEF] flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-[13px] font-semibold text-[#586563] hover:text-[#181F1D] rounded-full hover:bg-[#EEF4F4] transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectService(service.id);
              onClose();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-white bg-[#181F1D] hover:bg-[#2B3732] rounded-full transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Select This Treatment</span>
            <ArrowRight className="w-4 h-4 text-[#DF593B]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
