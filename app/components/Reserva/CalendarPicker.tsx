'use client';
import { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {
  Users,
  UserMinus,
  UserPlus,
  ArrowLeftCircle,
  ArrowRightCircle,
  Loader2,
  Calendar as CalendarIcon
} from 'lucide-react';

// Simplified internal loader
const InternalLoader = () => (
  <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm">
    <Loader2 className="w-12 h-12 text-lime-400 animate-spin mb-4" />
    <p className="text-white font-mono text-xs tracking-widest uppercase">Checking availability...</p>
  </div>
);

export default function CalendarPicker({
  loading,
  cabanas,
  setCabanas,
  calendar,
  selectedDates,
  setSelectedDates,
  onBack,
  setNumberOfPeople,
}: {
  loading: boolean;
  cabanas: any;
  calendar: any;
  selectedDates: { startDate: Date | null; endDate: Date | null };
  setCabanas: any;
  setSelectedDates: (dates: { startDate: Date | null; endDate: Date | null }) => void;
  onBack: () => void;
  setNumberOfPeople: (number: number) => void;
}) {
  const [localDates, setLocalDates] = useState<[Date | null, Date | null]>([selectedDates.startDate, selectedDates.endDate]);
  const [localPeople, setLocalPeople] = useState<number>(1);
  const [step, setStep] = useState<'people' | 'calendar'>('people');
  const [bookedDates, setBookedDates] = useState<Date[]>([]);
  const [noAvailability, setNoAvailability] = useState(false);

  const isBookedInRange = (start: Date | null, end: Date | null) => {
    if (!start || !end) return false;
    let currentDate = new Date(start);
    while (currentDate <= end) {
      if (bookedDates.some((bookedDate) => bookedDate.toDateString() === currentDate.toDateString())) {
        return true;
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return false;
  };

  const handleChange = (dates: [Date | null, Date | null]) => {
    setLocalDates(dates);
    const [start, end] = dates;
    if (start && end && end <= start) {
      setLocalDates([start, null]);
      return;
    }
    if (start && end) {
      if (isBookedInRange(start, end)) {
        setLocalDates([null, null]);
        return;
      }
      setSelectedDates({ startDate: start, endDate: end });
      const availableCabanas = cabanas.filter((cabana: any) => {
        const cabanaId = cabana.id || cabana.cabanaId;
        const cabanaCalendar = calendar.find((c: any) => c.cabanaId === cabanaId);
        const isOccupied = cabanaCalendar?.calendar.some((booking: { start: string; end: string }) => {
          const bookingStart = new Date(booking.start);
          const bookingEnd = new Date(booking.end);
          bookingStart.setHours(0, 0, 0, 0);
          bookingEnd.setHours(0, 0, 0, 0);
          return (start <= bookingEnd && end >= bookingStart);
        });
        return !isOccupied;
      });
      setCabanas(availableCabanas);
    }
  };

  const handlePeopleChange = (val: number) => {
    if (val > 0 && val <= 10) {
      setLocalPeople(val);
      setNumberOfPeople(val);
      if (cabanas.length === 0) return;

      const newBookedDates: Date[] = [];
      for (let i = 0; i < 365; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);
        date.setHours(0, 0, 0, 0);
        let availableCapacityTotal = 0;
        cabanas.forEach((cabana: any) => {
          const cabanaId = cabana.id || cabana.cabanaId;
          const cabanaCalendar = calendar.find((c: any) => c.cabanaId === cabanaId);
          const isOccupied = cabanaCalendar?.calendar.some((booking: { start: string; end: string }) => {
            const start = new Date(booking.start);
            const end = new Date(booking.end);
            start.setHours(0, 0, 0, 0);
            end.setHours(0, 0, 0, 0);
            return date >= start && date <= end;
          });
          if (!isOccupied) availableCapacityTotal += cabana.capacity;
        });
        if (availableCapacityTotal < val) newBookedDates.push(new Date(date));
      }
      setBookedDates(newBookedDates);
      setNoAvailability(newBookedDates.length === 365);
    }
  };

  // Busca este useEffect al final de CalendarPicker
  useEffect(() => {
    if (cabanas.length > 0 && calendar.length > 0) {
      handlePeopleChange(localPeople);
    }
  }, [localPeople, cabanas, calendar]); // 👈 Agregamos cabanas y calendar como dependencias
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-transparent px-4 py-20 relative overflow-hidden">
      {loading && <InternalLoader />}

      <div className="w-full max-w-xl bg-stone-900/40 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative z-10">
        {step === 'people' ? (
          <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Users className="text-lime-400 mb-6 w-12 h-12 opacity-80" />
            <h2 className="text-3xl md:text-4xl font-serif font-light text-white text-center mb-8 italic">
              How many guests?
            </h2>

            <div className="flex flex-col items-center gap-8 w-full">
              {/* Numeric Selector */}
              <div className="flex items-center gap-6 bg-black/30 p-2 rounded-full border border-white/5">
                <button
                  type="button"
                  onClick={() => setLocalPeople((prev) => Math.max(1, prev - 1))}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-lime-500 hover:text-black transition-all text-white"
                >
                  <UserMinus size={20} />
                </button>

                <span className={`text-4xl font-mono font-bold w-12 text-center transition-opacity ${cabanas.length === 0 ? 'opacity-20' : 'text-lime-400'}`}>
                  {localPeople}
                </span>

                <button
                  type="button"
                  onClick={() => setLocalPeople((prev) => Math.min(10, prev + 1))}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-lime-500 hover:text-black transition-all text-white"
                >
                  <UserPlus size={20} />
                </button>
              </div>

              {/* Visual person icons */}
              <div className="flex flex-wrap justify-center gap-2 min-h-[40px]">
                {Array.from({ length: localPeople }).map((_, index) => (
                  <Users key={index} className="text-lime-400/60 w-6 h-6 animate-in zoom-in duration-300" />
                ))}
              </div>

              <p className="text-stone-500 text-xs uppercase tracking-[0.2em] font-medium">
                Select between 1 and 10 guests
              </p>
            </div>

            {/* Navigation */}
            <div className="flex justify-between w-full mt-12 border-t border-white/5 pt-8">
              <button onClick={onBack} className="text-stone-500 hover:text-white transition-colors">
                <ArrowLeftCircle size={45} strokeWidth={1} />
              </button>
              <button onClick={() => setStep('calendar')} className="text-lime-500 hover:text-lime-400 transition-transform hover:scale-110">
                <ArrowRightCircle size={45} strokeWidth={1} />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500">
            <CalendarIcon className="text-lime-400 mb-6 w-12 h-12 opacity-80" />
            <h2 className="text-3xl md:text-4xl font-serif font-light text-white text-center mb-6 italic">
              Choose your dates
            </h2>

            {noAvailability && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm text-center mb-6 w-full">
                Sorry, there is no total availability for {localPeople} guests in the coming months.
              </div>
            )}

            <div className="custom-datepicker-container w-full flex justify-center">
              <DatePicker
                selected={localDates[0]}
                onChange={handleChange}
                startDate={localDates[0]}
                endDate={localDates[1]}
                selectsRange
                inline
                excludeDates={bookedDates}
                minDate={new Date()}
                calendarClassName="premium-calendar"
              />
            </div>

            <div className="w-full mt-8 pt-8 border-t border-white/5">
              <button
                onClick={() => setStep('people')}
                className="flex items-center gap-2 text-stone-500 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold"
              >
                <ArrowLeftCircle size={24} /> Back to guests
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx global>{`
        .premium-calendar {
          background: transparent !important;
          border: none !important;
          font-family: inherit !important;
          color: white !important;
        }
        .react-datepicker__header {
          background: transparent !important;
          border-bottom: 1px solid rgba(255,255,255,0.05) !important;
        }
        .react-datepicker__current-month, .react-datepicker__day-name {
          color: rgba(255,255,255,0.6) !important;
          text-transform: uppercase;
          font-size: 0.7rem;
          letter-spacing: 0.1em;
        }
        .react-datepicker__day {
          color: white !important;
          border-radius: 50% !important;
          transition: all 0.2s;
        }
        .react-datepicker__day:hover {
          background-color: rgba(163, 230, 53, 0.2) !important;
        }
        .react-datepicker__day--selected, 
        .react-datepicker__day--in-range,
        .react-datepicker__day--range-start {
          background-color: #a3e635 !important;
          color: black !important;
        }
        .react-datepicker__day--disabled {
          color: rgba(255,255,255,0.1) !important;
          text-decoration: line-through;
        }
        .react-datepicker__day--today {
          border: 1px solid #a3e635 !important;
          background: transparent !important;
        }
      `}</style>
    </div>
  );
}