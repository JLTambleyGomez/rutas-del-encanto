'use client';

import { useEffect, useState, useMemo } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import { EventInput } from '@fullcalendar/core';
import { Loader2 } from 'lucide-react';

export default function AdminCalendar() {
  const [events, setEvents] = useState<EventInput[]>([]);
  const [loading, setLoading] = useState(true);

  const calendarColors = ['#3b82f6', '#f59e0b', '#a855f7', '#10b981', '#ef4444'];
  const calendarLabels = ['iku-C1', 'Booking', 'Airbnb', 'iku-C2', 'iku-C3'];

  const calendarIds = useMemo(() => [
    process.env.NEXT_PUBLIC_CALENDAR_ID_CABANA1,
    process.env.NEXT_PUBLIC_ICAL_CALENDAR_BOOKING_CABANA1,
    process.env.NEXT_PUBLIC_ICAL_CALENDAR_AIRNB_CABANA1,
    process.env.NEXT_PUBLIC_CALENDAR_ID_CABANA2,
    process.env.NEXT_PUBLIC_CALENDAR_ID_CABANA3,
  ], []);

  useEffect(() => {
    const loadAllCalendars = async () => {
      setLoading(true);
      try {
        const allEventsResults = await Promise.all(
          calendarIds.map(async (id, index) => {
            if (!id) return [];
            try {
              const res = await fetch(`/api/calendar?calendarId=${encodeURIComponent(id)}`);
              if (!res.ok) return [];
              const data = await res.json();
              
              if (!Array.isArray(data)) return [];

              return data.map((e: any) => ({
                // Usamos un ID único combinando el index para evitar colisiones
                id: `${index}-${e.id}`, 
                title: `[${calendarLabels[index] || 'Ext'}] ${e.summary || 'Reserved'}`,
                // NORMALIZACIÓN: FullCalendar prefiere strings planos 'YYYY-MM-DD' o ISO
                start: e.start?.dateTime || e.start?.date || e.start,
                end: e.end?.dateTime || e.end?.date || e.end,
                backgroundColor: calendarColors[index],
                borderColor: 'transparent',
                textColor: '#ffffff',
                display: 'block' // Asegura que se renderice como bloque sólido
              }));
            } catch (err) {
              console.error(`Error en fetch de ${id}:`, err);
              return [];
            }
          })
        );

        const flatEvents = allEventsResults.flat();
        setEvents(flatEvents);
      } catch (err) {
        console.error('Error general:', err);
      } finally {
        setLoading(false);
      }
    };

    loadAllCalendars();
  }, [calendarIds]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-20 bg-zinc-900 rounded-[2rem]">
      <Loader2 className="animate-spin text-lime-400 w-10 h-10 mb-4" />
      <p className="text-stone-400 font-mono text-xs uppercase tracking-widest">Syncing Calendars...</p>
    </div>
  );

  return (
    <div className="admin-calendar-container bg-zinc-900 p-6 rounded-[2rem] border border-white/10 shadow-2xl">
      <style jsx global>{`
        /* Ajuste de altura mínima para asegurar visibilidad */
        .fc { min-height: 600px; }
        .admin-calendar-container .fc {
          color: #e2e8f0 !important;
          --fc-border-color: rgba(255, 255, 255, 0.1);
          --fc-button-bg-color: #27272a;
          --fc-button-border-color: rgba(255, 255, 255, 0.1);
          --fc-button-hover-bg-color: #3f3f46;
          --fc-today-bg-color: rgba(163, 230, 53, 0.2);
        }
        .admin-calendar-container .fc-col-header-cell-cushion,
        .admin-calendar-container .fc-daygrid-day-number {
          color: #f8fafc !important;
          text-decoration: none !important;
          padding: 5px !important;
        }
        .admin-calendar-container .fc-toolbar-title {
          color: #a3e635 !important;
          font-family: serif; font-style: italic;
        }
      `}</style>

      {/* La key={events.length} fuerza al componente a reconstruirse cuando llegan los datos */}
      <FullCalendar
        key={events.length} 
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={events}
        height="auto"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth'
        }}
        eventClassNames="rounded-md px-2 py-0.5 border-none shadow-md text-[10px]"
      />
      
      <div className="mt-8 flex flex-wrap gap-4 pt-6 border-t border-white/5">
        {calendarLabels.map((label, i) => (
          <div key={label} className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-full border border-white/5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: calendarColors[i] }} />
            <span className="text-[10px] text-stone-300 font-mono uppercase tracking-wider">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}