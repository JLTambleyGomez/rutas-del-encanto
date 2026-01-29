'use client';

import { useEffect, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import { EventInput } from '@fullcalendar/core';
import { Loader2 } from 'lucide-react';

export default function AdminCalendar() {
  const [events, setEvents] = useState<EventInput[]>([]);
  const [loading, setLoading] = useState(true);

  // Colores vibrantes para que resalten en el fondo oscuro
  const calendarColors = ['#3b82f6', '#f59e0b', '#a855f7', '#10b981', '#ef4444'];
  const calendarLabels = ['iku-C1', 'Booking', 'Airbnb', 'iku-C2', 'iku-C3'];

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch('/api/bookings');
        const data = await res.json();
        console.log(data)
        if (data.googleEvents) {
          const allEvents: EventInput[] = [];
          data.googleEvents.forEach((cal: any, i: number) => {
            const calEvents = cal.items.map((e: any) => ({
              id: e.id,
              title: `[${calendarLabels[i] || 'Ext'}] ${e.summary || 'Reserved'}`,
              start: e.start.dateTime || e.start.date,
              end: e.end.dateTime || e.end.date,
              backgroundColor: calendarColors[i],
              borderColor: 'transparent',
              textColor: '#ffffff', // Forzamos texto blanco en eventos
            }));
            allEvents.push(...calEvents);
          });
          setEvents(allEvents);
        }
      } catch (err) {
        console.error('Error loading calendar:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-20">
      <Loader2 className="animate-spin text-lime-400 w-10 h-10 mb-4" />
      <p className="text-stone-400 font-mono text-xs uppercase tracking-widest">Syncing Calendars...</p>
    </div>
  );

  return (
    <div className="admin-calendar-container bg-zinc-900 p-6 rounded-[2rem] border border-white/10 shadow-2xl">
      <style jsx global>{`
        /* Forzar colores de texto para que se vean en fondo oscuro */
        .admin-calendar-container .fc {
          color: #e2e8f0 !important; /* Texto general gris claro */
          --fc-border-color: rgba(255, 255, 255, 0.1);
          --fc-button-bg-color: #27272a;
          --fc-button-border-color: rgba(255, 255, 255, 0.1);
          --fc-button-hover-bg-color: #3f3f46;
          --fc-today-bg-color: rgba(163, 230, 53, 0.1); /* Lime-500 con opacidad */
        }
        .admin-calendar-container .fc-col-header-cell-cushion,
        .admin-calendar-container .fc-daygrid-day-number {
          color: #f8fafc !important; /* Números de días y cabeceras en blanco */
          text-decoration: none !important;
          padding: 8px !important;
        }
        .admin-calendar-container .fc-toolbar-title {
          color: #a3e635 !important; /* Título en color Lima */
          font-family: serif;
          font-style: italic;
        }
        .admin-calendar-container .fc-button-primary:disabled {
          background-color: #18181b !important;
          opacity: 0.5;
        }
        .admin-calendar-container .fc-event-title {
          font-weight: 600 !important;
          font-size: 0.75rem !important;
        }
      `}</style>

      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={events}
        height="auto"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth'
        }}
        eventClassNames="rounded-md px-2 py-0.5 border-none shadow-md"
      />
      
      {/* Legend */}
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