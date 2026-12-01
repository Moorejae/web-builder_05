import type { BookableService, EnhancementOption, TreatmentCategory } from '../data/spaData';

export const SERVICE_CHARGE_RATE = 0.18;

export interface ReservationQuoteInput {
  primaryService: BookableService;
  selectedEnhancements: EnhancementOption[];
  guestCount: number;
  includeServiceCharge?: boolean;
}

export interface ReservationQuote {
  durationMinutes: number;
  primarySubtotal: number;
  enhancementsSubtotal: number;
  subtotal: number;
  serviceCharge: number;
  total: number;
}

export interface ReservationFormInput {
  serviceId: string;
  date: string;
  timeSlot: string;
  guestCount: number;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
}

export interface ValidationErrors {
  date?: string;
  timeSlot?: string;
  guestCount?: string;
  fullName?: string;
  email?: string;
  phone?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationErrors;
}

export function filterTreatments(
  treatments: BookableService[],
  category: TreatmentCategory
): BookableService[] {
  if (category === 'all') {
    return treatments;
  }
  return treatments.filter((item) => item.category === category);
}

export function calculateReservationQuote(input: ReservationQuoteInput): ReservationQuote {
  const safeGuests = Math.max(1, Math.min(4, Math.floor(input.guestCount || 1)));
  const enhancementDuration = input.selectedEnhancements.reduce(
    (sum, item) => sum + item.durationMinutes,
    0
  );
  const primarySubtotal = input.primaryService.price * safeGuests;
  const enhancementsSubtotal =
    input.selectedEnhancements.reduce((sum, item) => sum + item.price, 0) * safeGuests;
  const subtotal = primarySubtotal + enhancementsSubtotal;
  const shouldApplyCharge = input.includeServiceCharge ?? true;
  const serviceCharge = shouldApplyCharge ? Math.round(subtotal * SERVICE_CHARGE_RATE) : 0;

  return {
    durationMinutes: input.primaryService.durationMinutes + enhancementDuration,
    primarySubtotal,
    enhancementsSubtotal,
    subtotal,
    serviceCharge,
    total: subtotal + serviceCharge,
  };
}

export function validateReservationForm(
  input: ReservationFormInput,
  todayIso: string
): ValidationResult {
  const errors: ValidationErrors = {};

  if (!input.date || !/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    errors.date = 'Select a valid visit date.';
  } else if (input.date < todayIso) {
    errors.date = 'Visit date must be today or a future date.';
  }

  if (!input.timeSlot.trim()) {
    errors.timeSlot = 'Choose an arrival window.';
  }

  if (!Number.isInteger(input.guestCount) || input.guestCount < 1 || input.guestCount > 4) {
    errors.guestCount = 'Party size must be between 1 and 4 guests.';
  }

  const trimmedName = input.fullName.trim();
  if (trimmedName.length < 2) {
    errors.fullName = 'Enter the guest full name (at least 2 characters).';
  }

  const trimmedEmail = input.email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address for confirmation.';
  }

  const digitsOnly = input.phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Enter a 10-digit phone number for arrival updates.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateConfirmationCode(input: Pick<ReservationFormInput, 'date' | 'timeSlot' | 'email' | 'serviceId'>): string {
  const seed = `${input.date}|${input.timeSlot}|${input.email.trim().toLowerCase()}|${input.serviceId}`;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const numeric = (Math.abs(hash) % 9000) + 1000;
  return `MRN-${numeric}`;
}

export function formatCurrency(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  if (remainder === 0) {
    return `${hours} hr${hours > 1 ? 's' : ''}`;
  }
  return `${hours} hr ${remainder} min`;
}

export function getTomorrowIsoDate(now: Date = new Date()): string {
  const next = new Date(now.getTime());
  next.setDate(next.getDate() + 1);
  const year = next.getFullYear();
  const month = String(next.getMonth() + 1).padStart(2, '0');
  const day = String(next.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
