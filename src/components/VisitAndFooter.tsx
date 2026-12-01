export function VisitAndFooter() {
  return (
    <>
      <section id="visit" className="scroll-mt-20 py-16 sm:py-24 bg-[#F4F7F7]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            <div>
              <h2 className="font-display text-[20px] font-bold tracking-[-0.02em] text-[#181F1D] mb-3.5">
                Location &amp; Hours
              </h2>
              <address className="not-italic text-[15px] leading-[1.7] text-[#586563] space-y-2">
                <p className="text-[#181F1D] font-semibold">418 NW 11th Ave, Portland, OR 97209</p>
                <p>Daily 08:00 – 22:00 (Final thermal entry at 20:00)</p>
                <p className="tabular-nums">(503) 555-0148 · desk@marenthermal.com</p>
              </address>
            </div>

            <div>
              <h2 className="font-display text-[20px] font-bold tracking-[-0.02em] text-[#181F1D] mb-3.5">
                Bath Hall Etiquette
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#586563]">
                All pools and saunas are quiet, phone-free zones. Please bring swimwear for the
                communal bath hall; organic linen robes, towels, sandals, and botanical toiletries
                are provided at check-in.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[20px] font-bold tracking-[-0.02em] text-[#181F1D] mb-3.5">
                Arrival &amp; Rescheduling
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#586563]">
                Arrive fifteen minutes before your scheduled window so you can change without haste.
                Reservations may be rescheduled or cancelled without charge up to 24 hours ahead.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#18201D] text-[#B8C6C1] border-t border-[#26312D]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <a
            href="#top"
            className="font-display text-[20px] font-bold tracking-[-0.03em] text-[#FFFFFF] whitespace-nowrap shrink-0"
          >
            Maren Thermal House
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-[13px] font-medium"
          >
            <a href="#treatments" className="hover:text-[#FFFFFF] transition-colors">
              Treatments
            </a>
            <a href="#circuit" className="hover:text-[#FFFFFF] transition-colors">
              Thermal Circuit
            </a>
            <a href="#rituals" className="hover:text-[#FFFFFF] transition-colors">
              Rituals
            </a>
            <a href="#reserve" className="hover:text-[#FFFFFF] transition-colors">
              Reserve
            </a>
          </nav>

          <p className="text-[13px] text-[#8A9A94]">
            © {new Date().getFullYear()} Maren Thermal House. Portland, Oregon.
          </p>
        </div>
      </footer>
    </>
  );
}
