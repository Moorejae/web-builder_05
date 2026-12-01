import test from 'node:test';
import assert from 'node:assert/strict';
import { ENHANCEMENTS, TREATMENTS } from '../data/spaData';
import {
  calculateReservationQuote,
  filterTreatments,
  formatCurrency,
  formatDuration,
  generateConfirmationCode,
  validateReservationForm,
} from './booking';

test('filterTreatments returns all items for "all" and narrows accurately by category', () => {
  const all = filterTreatments(TREATMENTS, 'all');
  assert.equal(all.length, TREATMENTS.length);

  const bodywork = filterTreatments(TREATMENTS, 'bodywork');
  assert.ok(bodywork.length > 0);
  assert.ok(bodywork.every((t) => t.category === 'bodywork'));

  const facials = filterTreatments(TREATMENTS, 'facials');
  assert.ok(facials.length > 0);
  assert.ok(facials.every((t) => t.category === 'facials'));

  const bathhouse = filterTreatments(TREATMENTS, 'bathhouse');
  assert.ok(bathhouse.length > 0);
  assert.ok(bathhouse.every((t) => t.category === 'bathhouse'));
});

test('calculateReservationQuote computes per-guest totals, duration, and 18% service charge', () => {
  const basalt = TREATMENTS[0]; // 90 min, $215
  const scalpOil = ENHANCEMENTS[0]; // 15 min, $35
  const teaTray = ENHANCEMENTS[2]; // 0 min, $20

  const quote = calculateReservationQuote({
    primaryService: basalt,
    selectedEnhancements: [scalpOil, teaTray],
    guestCount: 2,
    includeServiceCharge: true,
  });

  assert.equal(quote.durationMinutes, 105);
  assert.equal(quote.primarySubtotal, 430);
  assert.equal(quote.enhancementsSubtotal, 110);
  assert.equal(quote.subtotal, 540);
  assert.equal(quote.serviceCharge, Math.round(540 * 0.18));
  assert.equal(quote.total, 540 + Math.round(540 * 0.18));
});

test('validateReservationForm rejects missing/invalid fields and accepts valid input', () => {
  const invalid = validateReservationForm(
    {
      serviceId: 'deep-basalt-bodywork',
      date: '2026-11-01',
      timeSlot: '',
      guestCount: 0,
      fullName: 'A',
      email: 'not-an-email',
      phone: '12345',
      notes: '',
    },
    '2026-12-01'
  );

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.date);
  assert.ok(invalid.errors.timeSlot);
  assert.ok(invalid.errors.guestCount);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);

  const valid = validateReservationForm(
    {
      serviceId: 'deep-basalt-bodywork',
      date: '2026-12-05',
      timeSlot: '14:00',
      guestCount: 2,
      fullName: 'Elena Sorensen',
      email: 'elena@example.com',
      phone: '(503) 555-0194',
      notes: 'Prefer firm pressure on upper back.',
    },
    '2026-12-01'
  );

  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('generateConfirmationCode is deterministic and follows MRN-XXXX format', () => {
  const payload = {
    date: '2026-12-05',
    timeSlot: '14:00',
    email: 'Elena@Example.com',
    serviceId: 'deep-basalt-bodywork',
  };
  const codeA = generateConfirmationCode(payload);
  const codeB = generateConfirmationCode({ ...payload, email: 'elena@example.com' });

  assert.match(codeA, /^MRN-\d{4}$/);
  assert.equal(codeA, codeB);
});

test('formatting helpers return clean currency and human duration strings', () => {
  assert.equal(formatCurrency(1240), '$1,240');
  assert.equal(formatDuration(45), '45 min');
  assert.equal(formatDuration(120), '2 hrs');
  assert.equal(formatDuration(105), '1 hr 45 min');
});
