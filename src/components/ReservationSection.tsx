import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Minus, Plus } from 'lucide-react';
import {
  ALL_BOOKABLE_SERVICES,
  ENHANCEMENTS,
  TIME_SLOTS,
  type BookableService,
} from '../data/spaData';
import {
  calculateReservationQuote,
  formatCurrency,
  formatDuration,
  generateConfirmationCode,
  getTodayIsoDate,
  getTomorrowIsoDate,
  validateReservationForm,
  type ValidationErrors,
} from '../utils/booking';

export interface ConfirmedReservation {
  confirmationCode: string;
  service: BookableService;
  date: string;
  timeSlot: string;
  guestCount: number;
  enhancementNames: string[];
  fullName: string;
  email: string;
  phone: string;
  notes: string;
  durationMinutes: number;
  total: number;
}

interface ReservationSectionProps {
  selectedServiceId: string;
  onChangeServiceId: (serviceId: string) => void;
  confirmedReservation: ConfirmedReservation | null;
  onConfirmReservation: (reservation: ConfirmedReservation) => void;
  onResetReservation: () => void;
}

export function ReservationSection({
  selectedServiceId,
  onChangeServiceId,
  confirmedReservation,
  onConfirmReservation,
  onResetReservation,
}: ReservationSectionProps) {
  const [todayIso] = useState(() => getTodayIsoDate());
  const [date, setDate] = useState<string>(() => getTomorrowIsoDate());
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[1]);
  const [guestCount, setGuestCount] = useState<number>(1);
  const [selectedEnhancementIds, setSelectedEnhancementIds] = useState<string[]>([]);
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState<boolean>(false);

  const primaryService =
    ALL_BOOKABLE_SERVICES.find((s) => s.id === selectedServiceId) ?? ALL_BOOKABLE_SERVICES[0];

  const selectedEnhancements = ENHANCEMENTS.filter((item) =>
    selectedEnhancementIds.includes(item.id)
  );

  const quote = calculateReservationQuote({
    primaryService,
    selectedEnhancements,
    guestCount,
    includeServiceCharge: true,
  });

  const toggleEnhancement = (id: string) => {
    setSelectedEnhancementIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const clearFieldError = (field: keyof ValidationErrors) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmittedOnce(true);

    const validation = validateReservationForm(
      {
        serviceId: primaryService.id,
        date,
        timeSlot,
        guestCount,
        fullName,
        email,
        phone,
        notes,
      },
      todayIso
    );

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const confirmationCode = generateConfirmationCode({
      date,
      timeSlot,
      email,
      serviceId: primaryService.id,
    });

    onConfirmReservation({
      confirmationCode,
      service: primaryService,
      date,
      timeSlot,
      guestCount,
      enhancementNames: selectedEnhancements.map((e) => e.name),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      durationMinutes: quote.durationMinutes,
      total: quote.total,
    });
  };

  const handleStartNew = () => {
    onResetReservation();
    setSelectedEnhancementIds([]);
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setErrors({});
    setHasSubmittedOnce(false);
  };

  const errorCount = Object.keys(errors).length;

  return (
    <section
      id="reserve"
      aria-labelledby="reservation-heading"
      className="scroll-mt-20 py-20 sm:py-28 bg-gradient-to-b from-[#E5F0F2] via-[#ECF3F4] to-[#F4F7F7] border-t border-[#DAE3E4]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        <div className="max-w-[620px] mb-12">
          <p className="text-[12px] font-semibold tracking-[0.06em] text-[#586563] uppercase mb-2.5">
            Reservations
          </p>
          <h2
            id="reservation-heading"
            className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#181F1D] mb-3"
          >
            Reserve your quiet window.
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#586563]">
            No prepayment is charged today. A reservation holds your space in the bath hall or
            treatment suite with free rescheduling up to 24 hours before arrival.
          </p>
        </div>

        {confirmedReservation ? (
          <div
            data-testid="reservation-confirmation"
            className="max-w-[900px] bg-[#FFFFFF] border border-[#DAE3E4] rounded-[20px] p-6 sm:p-10 shadow-[0_14px_36px_rgba(24,35,33,0.06)]"
          >
            <div className="flex items-start gap-3.5 pb-6 border-b border-[#E6EFEF]">
              <CheckCircle2
                className="w-6 h-6 text-[#68A82B] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-[13px] font-semibold text-[#3C6C14] mb-1">
                  Reservation Confirmed · Reference{' '}
                  <span className="font-mono">{confirmedReservation.confirmationCode}</span>
                </p>
                <h3 className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.025em] leading-tight text-[#181F1D]">
                  We look forward to welcoming you, {confirmedReservation.fullName}.
                </h3>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 py-6 border-b border-[#E6EFEF] text-[14px]">
              <div>
                <dt className="text-[#586563] mb-1">Selected Experience</dt>
                <dd className="font-semibold text-[#181F1D]">{confirmedReservation.service.name}</dd>
              </div>
              <div>
                <dt className="text-[#586563] mb-1">Arrival Date &amp; Window</dt>
                <dd className="font-semibold text-[#181F1D] tabular-nums">
                  {confirmedReservation.date} at {confirmedReservation.timeSlot}
                </dd>
              </div>
              <div>
                <dt className="text-[#586563] mb-1">Party Size &amp; Duration</dt>
                <dd className="font-semibold text-[#181F1D] tabular-nums">
                  {confirmedReservation.guestCount}{' '}
                  {confirmedReservation.guestCount === 1 ? 'Guest' : 'Guests'} ·{' '}
                  {formatDuration(confirmedReservation.durationMinutes)}
                </dd>
              </div>
              <div>
                <dt className="text-[#586563] mb-1">Estimated Total (incl. 18% service)</dt>
                <dd className="font-display text-[20px] font-extrabold text-[#181F1D] tabular-nums">
                  {formatCurrency(confirmedReservation.total)}
                </dd>
              </div>
              <div>
                <dt className="text-[#586563] mb-1">Confirmation Sent To</dt>
                <dd className="text-[#181F1D]">
                  {confirmedReservation.email} · {confirmedReservation.phone}
                </dd>
              </div>
              <div>
                <dt className="text-[#586563] mb-1">Optional Enhancements</dt>
                <dd className="text-[#181F1D]">
                  {confirmedReservation.enhancementNames.length > 0
                    ? confirmedReservation.enhancementNames.join(', ')
                    : 'None added'}
                </dd>
              </div>
            </dl>

            <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[13px] text-[#586563]">
                Please arrive 15 minutes before {confirmedReservation.timeSlot} at 418 NW 11th Ave.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onResetReservation}
                  className="px-5 py-2.5 text-[13px] font-semibold text-[#181F1D] border border-[#DAE3E4] hover:border-[#181F1D] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  Modify Details
                </button>
                <button
                  type="button"
                  onClick={handleStartNew}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-white bg-[#181F1D] hover:bg-[#2B3732] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Book Another Visit</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#DF593B]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
          >
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DAE3E4] rounded-[20px] p-6 sm:p-8 shadow-[0_12px_32px_rgba(24,35,33,0.04)] space-y-7">
              {hasSubmittedOnce && errorCount > 0 && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4 rounded-[12px] bg-[#FDF2F2] border border-[#E7C4C4] text-[13px] text-[#7A1E1E]"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    Please review the {errorCount} highlighted{' '}
                    {errorCount === 1 ? 'field' : 'fields'} below before confirming your reservation.
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-[13px] font-semibold text-[#181F1D] mb-2"
                >
                  Treatment or Ritual
                </label>
                <select
                  id="booking-service"
                  value={primaryService.id}
                  onChange={(e) => onChangeServiceId(e.target.value)}
                  className="w-full h-11 px-3.5 text-[14px] text-[#181F1D] bg-[#FFFFFF] border border-[#DAE3E4] rounded-[10px] focus:border-[#181F1D]"
                >
                  {ALL_BOOKABLE_SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} — {formatDuration(service.durationMinutes)} (
                      {formatCurrency(service.price)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[13px] font-semibold text-[#181F1D] mb-2"
                  >
                    Visit Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayIso}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      clearFieldError('date');
                    }}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? 'booking-date-error' : undefined}
                    className={`w-full h-11 px-3.5 text-[14px] text-[#181F1D] bg-[#FFFFFF] border rounded-[10px] tabular-nums ${
                      errors.date ? 'border-[#9B2C2C]' : 'border-[#DAE3E4]'
                    }`}
                  />
                  {errors.date && (
                    <p
                      id="booking-date-error"
                      className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#9B2C2C]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.date}</span>
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-[13px] font-semibold text-[#181F1D] mb-2">
                    Number of Guests (1–4)
                  </span>
                  <div className="flex items-center justify-between h-11 px-2 border border-[#DAE3E4] rounded-[10px] bg-[#FFFFFF]">
                    <button
                      type="button"
                      onClick={() => setGuestCount((prev) => Math.max(1, prev - 1))}
                      disabled={guestCount <= 1}
                      aria-label="Decrease guest count"
                      className="w-9 h-9 inline-flex items-center justify-center rounded-full text-[#181F1D] hover:bg-[#EEF4F4] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span
                      data-testid="guest-count-value"
                      className="text-[14px] font-semibold text-[#181F1D] tabular-nums"
                    >
                      {guestCount} {guestCount === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuestCount((prev) => Math.min(4, prev + 1))}
                      disabled={guestCount >= 4}
                      aria-label="Increase guest count"
                      className="w-9 h-9 inline-flex items-center justify-center rounded-full text-[#181F1D] hover:bg-[#EEF4F4] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <span className="block text-[13px] font-semibold text-[#181F1D] mb-2.5">
                  Arrival Window
                </span>
                <div
                  role="group"
                  aria-label="Arrival time window"
                  className="grid grid-cols-3 sm:grid-cols-5 gap-2"
                >
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setTimeSlot(slot);
                          clearFieldError('timeSlot');
                        }}
                        className={`h-11 text-[13px] font-semibold tabular-nums rounded-full border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#181F1D] border-[#181F1D] text-white'
                            : 'bg-[#FFFFFF] border-[#DAE3E4] text-[#181F1D] hover:border-[#181F1D]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <fieldset className="pt-2 border-t border-[#E6EFEF]">
                <legend className="text-[13px] font-semibold text-[#181F1D] pt-4 mb-3">
                  Optional Enhancements (per guest)
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ENHANCEMENTS.map((enhancement) => {
                    const checked = selectedEnhancementIds.includes(enhancement.id);
                    return (
                      <label
                        key={enhancement.id}
                        className={`flex items-start gap-3 p-3.5 rounded-[12px] border transition-colors cursor-pointer ${
                          checked
                            ? 'border-[#181F1D] bg-[#F2F7F7]'
                            : 'border-[#DAE3E4] bg-[#FFFFFF] hover:border-[#A8B8BA]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleEnhancement(enhancement.id)}
                          className="mt-1 h-4 w-4 accent-[#181F1D] shrink-0"
                        />
                        <div className="text-[13px] leading-snug">
                          <div className="font-semibold text-[#181F1D]">
                            {enhancement.name}{' '}
                            <span className="font-mono text-[#586563] tabular-nums">
                              +{formatCurrency(enhancement.price)}
                            </span>
                          </div>
                          <div className="text-[#586563] mt-0.5">{enhancement.detail}</div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="pt-5 border-t border-[#E6EFEF] space-y-5">
                <h3 className="font-display text-[15px] font-bold text-[#181F1D]">
                  Guest Contact Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="guest-full-name"
                      className="block text-[13px] font-semibold text-[#181F1D] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="guest-full-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Clara Lindholm"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        clearFieldError('fullName');
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'guest-full-name-error' : undefined}
                      className={`w-full h-11 px-3.5 text-[14px] text-[#181F1D] bg-[#FFFFFF] border rounded-[10px] placeholder:text-[#8E9B9D] ${
                        errors.fullName ? 'border-[#9B2C2C]' : 'border-[#DAE3E4]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="guest-full-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#9B2C2C]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="guest-email"
                      className="block text-[13px] font-semibold text-[#181F1D] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      autoComplete="email"
                      placeholder="clara@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError('email');
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'guest-email-error' : undefined}
                      className={`w-full h-11 px-3.5 text-[14px] text-[#181F1D] bg-[#FFFFFF] border rounded-[10px] placeholder:text-[#8E9B9D] ${
                        errors.email ? 'border-[#9B2C2C]' : 'border-[#DAE3E4]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="guest-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#9B2C2C]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="block text-[13px] font-semibold text-[#181F1D] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(503) 555-0192"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        clearFieldError('phone');
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'guest-phone-error' : undefined}
                      className={`w-full h-11 px-3.5 text-[14px] text-[#181F1D] bg-[#FFFFFF] border rounded-[10px] placeholder:text-[#8E9B9D] ${
                        errors.phone ? 'border-[#9B2C2C]' : 'border-[#DAE3E4]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="guest-phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#9B2C2C]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="guest-notes"
                      className="block text-[13px] font-semibold text-[#181F1D] mb-1.5"
                    >
                      Health &amp; Pressure Notes (Optional)
                    </label>
                    <textarea
                      id="guest-notes"
                      rows={3}
                      placeholder="Injuries, scent sensitivities, or preferred bodywork pressure..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-3.5 text-[14px] text-[#181F1D] bg-[#FFFFFF] border border-[#DAE3E4] rounded-[10px] placeholder:text-[#8E9B9D]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <aside
              aria-label="Reservation summary"
              className="lg:col-span-5 bg-[#FFFFFF] border border-[#DAE3E4] rounded-[20px] p-6 sm:p-8 shadow-[0_12px_32px_rgba(24,35,33,0.04)] lg:sticky lg:top-24"
            >
              <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#181F1D] pb-4 border-b border-[#E6EFEF]">
                Session Summary
              </h3>

              <div className="py-5 border-b border-[#E6EFEF] space-y-1.5">
                <div className="text-[13px] text-[#586563]">{primaryService.categoryLabel}</div>
                <div
                  data-testid="summary-service-name"
                  className="text-[16px] font-bold text-[#181F1D]"
                >
                  {primaryService.name}
                </div>
                <div className="text-[13px] text-[#586563] tabular-nums">
                  {date || 'Select date'} · {timeSlot} · {guestCount}{' '}
                  {guestCount === 1 ? 'Guest' : 'Guests'} · {formatDuration(quote.durationMinutes)}
                </div>
              </div>

              <dl className="py-5 border-b border-[#E6EFEF] space-y-3 text-[14px]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#586563]">
                    {primaryService.name} × {guestCount}
                  </dt>
                  <dd className="font-display font-semibold text-[#181F1D] tabular-nums shrink-0">
                    {formatCurrency(quote.primarySubtotal)}
                  </dd>
                </div>

                {selectedEnhancements.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-4">
                    <dt className="text-[#586563]">
                      {item.name} × {guestCount}
                    </dt>
                    <dd className="font-display font-semibold text-[#181F1D] tabular-nums shrink-0">
                      {formatCurrency(item.price * guestCount)}
                    </dd>
                  </div>
                ))}

                <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#E6EFEF]">
                  <dt className="text-[#586563]">Practitioner service charge (18%)</dt>
                  <dd className="font-display font-semibold text-[#181F1D] tabular-nums shrink-0">
                    {formatCurrency(quote.serviceCharge)}
                  </dd>
                </div>
              </dl>

              <div className="py-5 flex items-baseline justify-between gap-4">
                <span className="text-[14px] font-semibold text-[#181F1D]">Estimated Total</span>
                <span
                  data-testid="summary-total"
                  className="font-display text-[28px] font-extrabold tracking-[-0.03em] text-[#181F1D] tabular-nums"
                >
                  {formatCurrency(quote.total)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 inline-flex items-center justify-center gap-2.5 text-[14px] font-semibold text-white bg-[#181F1D] hover:bg-[#2B3732] rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Confirm Reservation</span>
                <ArrowRight className="w-4 h-4 text-[#DF593B]" aria-hidden="true" />
              </button>

              <p className="mt-4 text-[12px] leading-relaxed text-[#586563]">
                Paid on site at check-out. Our 18% service charge goes directly toward practitioner
                wages and benefits—additional gratuity is neither expected nor accepted.
              </p>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
