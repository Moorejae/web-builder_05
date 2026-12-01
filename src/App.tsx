import { useState } from 'react';
import { TREATMENTS, type BookableService } from './data/spaData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { TreatmentProtocolModal } from './components/TreatmentProtocolModal';
import { SanctuaryTourModal } from './components/SanctuaryTourModal';
import { ThermalCircuitSection } from './components/ThermalCircuitSection';
import { RitualsAndProofSection } from './components/RitualsAndProofSection';
import {
  ReservationSection,
  type ConfirmedReservation,
} from './components/ReservationSection';
import { VisitAndFooter } from './components/VisitAndFooter';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(TREATMENTS[0].id);
  const [inspectedService, setInspectedService] = useState<BookableService | null>(null);
  const [tourOpen, setTourOpen] = useState<boolean>(false);
  const [confirmedReservation, setConfirmedReservation] =
    useState<ConfirmedReservation | null>(null);

  const scrollToReservations = () => {
    const target = document.getElementById('reserve');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceAndScroll = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setConfirmedReservation(null);
    scrollToReservations();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7F7] text-[#181F1D]">
      <Header onReserveClick={scrollToReservations} />

      <main className="flex-1">
        <HeroSection
          onReserveClick={scrollToReservations}
          onOpenTour={() => setTourOpen(true)}
        />

        <TreatmentsSection
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectServiceAndScroll}
          onInspectProtocol={setInspectedService}
        />

        <ThermalCircuitSection />

        <RitualsAndProofSection
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectServiceAndScroll}
        />

        <ReservationSection
          selectedServiceId={selectedServiceId}
          onChangeServiceId={(id) => {
            setSelectedServiceId(id);
            setConfirmedReservation(null);
          }}
          confirmedReservation={confirmedReservation}
          onConfirmReservation={setConfirmedReservation}
          onResetReservation={() => setConfirmedReservation(null)}
        />
      </main>

      <VisitAndFooter />

      <TreatmentProtocolModal
        service={inspectedService}
        onClose={() => setInspectedService(null)}
        onSelectService={handleSelectServiceAndScroll}
      />

      <SanctuaryTourModal
        open={tourOpen}
        onClose={() => setTourOpen(false)}
        onReserveClick={scrollToReservations}
      />
    </div>
  );
}
