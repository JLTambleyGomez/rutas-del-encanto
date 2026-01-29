'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import CabanasList from './CabanasList';
import CalendarPicker from './CalendarPicker';
import ServicesPicker from './ServicesPicker';
import UserForm from './UserForm';
import Checkout from './Checkout';
import PaymentStatusView from './PaymentSuccess';

export default function ReservaFlow() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const [selectedCabanas, setSelectedCabanas] = useState<any[]>([]);
  const [selectedDates, setSelectedDates] = useState<{ startDate: Date | null, endDate: Date | null }>({ startDate: null, endDate: null });
  const [selectedServices, setSelectedServices] = useState<{ name: string; quantity: number; price: number }[]>([]);
  const [userData, setUserData] = useState<{ name: string, id: string, email: string }>({ name: '', id: '', email: '' });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [cabanas, setCabanas] = useState([]);
  const [calendar, setCalendar] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  // Pasos para el indicador visual
  const stepsLabels = ["Fechas", "Cabañas", "Servicios", "Datos", "Pago"];

  const calendarIds = {
    '1': [
      process.env.NEXT_PUBLIC_CALENDAR_ID_CABANA1,
      process.env.NEXT_PUBLIC_ICAL_CALENDAR_BOOKING_CABANA1,
      process.env.NEXT_PUBLIC_ICAL_CALENDAR_AIRNB_CABANA1,
    ],
    '2': [process.env.NEXT_PUBLIC_CALENDAR_ID_CABANA2],
    '3': [process.env.NEXT_PUBLIC_CALENDAR_ID_CABANA3],
  };

  const fetchCabanas = async () => {
    const response = await fetch('/api/cabins');
    const data = await response.json();
    if (data.length === 0) return await fetchCabanas();
    const activeCabanas = data.filter((cabana: any) => cabana.active === true);
    setCabanas(activeCabanas);
  };

  const fetchCalendar = async (activeCabanas: any[]) => {
    try {
      const calendarData = await Promise.all(
        activeCabanas.map(async (cabana) => {
          const ids = calendarIds[cabana.id as keyof typeof calendarIds];
          if (!ids || ids.length === 0) return null;

          // Usamos Promise.all pero con manejo de errores interno por cada ID
          const eventsByCalendar = await Promise.all(
            ids.map(async (calendarId) => {
              try {
                const response = await fetch(`/api/calendar?calendarId=${calendarId}`);

                if (!response.ok) {
                  console.warn(`Error en calendario ${calendarId}: Status ${response.status}`);
                  return []; // Retorna array vacío si el API falla (400, 500, etc)
                }

                const data = await response.json();
                return Array.isArray(data) ? data : [];
              } catch (err) {
                console.error(`Fallo crítico al conectar con /api/calendar para el ID: ${calendarId}`, err);
                return []; // Si el fetch falla (timeout o red), ignoramos este calendario
              }
            })
          );

          // Al usar .flat(), los arrays vacíos de calendarios fallidos simplemente desaparecen
          return {
            cabanaId: cabana.id,
            calendar: eventsByCalendar.flat()
          };
        })
      );

      setCalendar(calendarData.filter(Boolean) as any);
    } catch (error) {
      console.error('Error general al procesar la lista de cabañas:', error);
    }
  };

  const fetchServices = async () => {
    const res = await fetch('/api/services');
    const data = await res.json();
    if (data.length > 0) setServices(data);
  };

  useEffect(() => {
    const status = searchParams.get('bold-tx-status');
    const orderId = searchParams.get('bold-order-id');

    if (status) {
      setStep(6);
    }

  }, [searchParams]);

  useEffect(() => {
    if (step !== 1) return;
    setLoading(true);
    const init = async () => {
      if (cabanas.length > 0) {
        const activeCabanas = cabanas.filter((c: any) => c.active);
        await fetchCalendar(activeCabanas);
        setLoading(false);
      }
    };
    init();
  }, [cabanas]);

  useEffect(() => {
    if (step === 1) {
      setLoading(true);
      const init = async () => {
        await fetchCabanas();
        await fetchServices();
        setLoading(false);
      };
      init();
    }
  }, [step]);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-black">
      {/* Imagen de Fondo con Overlay */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/background1.jpg"
          alt="Fondo Reserva"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
      </div>

      {/* Header con Indicador de Progreso (solo si no es éxito total) */}
      {step < 6 && (
        <header className="relative z-20 pt-10 px-4">
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between mb-2">
              {stepsLabels.map((label, i) => (
                <div key={label} className="flex flex-col items-center flex-1">
                  <div className={`h-1 w-full rounded-full transition-all duration-500 ${step > i ? 'bg-lime-400' : 'bg-white/10'}`} />
                  <span className={`text-[10px] mt-2 uppercase tracking-widest font-bold ${step === i + 1 ? 'text-lime-400' : 'text-stone-500'}`}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </header>
      )}

      {/* Contenedor de Flujo */}
      <section className="relative z-10 w-full">
        {step === 1 && (
          <CalendarPicker
            loading={loading}
            cabanas={cabanas}
            setCabanas={setCabanas}
            calendar={calendar}
            selectedDates={selectedDates}
            setSelectedDates={(dates) => { setSelectedDates(dates); nextStep(); }}
            onBack={() => router.push('/')}
            setNumberOfPeople={setNumberOfPeople}
          />
        )}

        {step === 2 && (
          <CabanasList
            cabanas={cabanas}
            selectedCabanas={selectedCabanas}
            numberOfPeople={numberOfPeople}
            setNumberOfPeople={setNumberOfPeople}
            setSelectedCabanas={setSelectedCabanas}
            onNext={nextStep}
            onBack={prevStep}
          />
        )}

        {step === 3 && (
          <ServicesPicker
            services={services}
            selectedDates={selectedDates}
            selectedServices={selectedServices}
            setSelectedServices={setSelectedServices}
            onNext={nextStep}
            onBack={prevStep}
            numberOfPeople={numberOfPeople}
          />
        )}

        {step === 4 && (
          <UserForm
            userData={userData}
            setUserData={setUserData}
            termsAccepted={termsAccepted}
            setTermsAccepted={setTermsAccepted}
            onNext={nextStep}
            onBack={prevStep}
          />
        )}

        {step === 5 && (
          <Checkout
            selectedCabanas={selectedCabanas}
            selectedDates={selectedDates}
            selectedServices={selectedServices}
            userData={userData}
            termsAccepted={termsAccepted}
            numberOfPeople={numberOfPeople}
            onBack={prevStep}
            onNext={nextStep}
          />
        )}
        {step === 6 && (
          <PaymentStatusView
            status={searchParams.get('bold-tx-status') || ''}
            orderId={searchParams.get('bold-order-id') || ''}
            onRetry={() => setStep(5)} // Permite volver al checkout si falló
          />
        )}
      </section>
    </main>
  );
}