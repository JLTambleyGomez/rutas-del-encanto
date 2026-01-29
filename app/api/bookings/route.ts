import { NextResponse } from 'next/server';
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json();
  const booking = await prisma.booking.create({
    data: {
      orderId: body.orderId,
      cabanaId: parseInt(body.cabanaId),
      userEmail: body.userEmail,
      userName: body.userName,
      startDate: new Date(body.startDate),
      endDate: new Date(body.endDate),
      totalAmount: parseFloat(body.amount),
      status: "PENDING"
    }
  });
  return NextResponse.json(booking);
}



export async function GET() {
  try {
    // 1. Obtener bookings locales de Prisma
    const dbBookings = await prisma.booking.findMany({
      orderBy: { createdAt: 'desc' },
    });

    // 2. Definir los calendarios (Google e iCal mezclados)
    const calendarGroups = [
      process.env.NEXT_PUBLIC_CALENDAR_ID_CABANA1,
      process.env.NEXT_PUBLIC_ICAL_CALENDAR_BOOKING_CABANA1,
      process.env.NEXT_PUBLIC_ICAL_CALENDAR_AIRNB_CABANA1,
      process.env.NEXT_PUBLIC_CALENDAR_ID_CABANA2,
      process.env.NEXT_PUBLIC_CALENDAR_ID_CABANA3,
    ].filter(Boolean) as string[];

    // 3. Usar tu endpoint /api/calendar que ya resuelve el parseo de iCal
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    const googleEvents = await Promise.all(
      calendarGroups.map(async (calendarId) => {
        try {
          // Llamamos a tu propia API interna que ya sabe manejar iCal
          const res = await fetch(`${baseUrl}/api/calendar?calendarId=${calendarId}`);
          
          if (!res.ok) throw new Error(`Status ${res.status}`);
          
          const events = await res.json();
          
          // Formateamos los eventos para que FullCalendar los entienda
          const formattedEvents = Array.isArray(events) ? events.map((e: any) => ({
            id: e.id || Math.random().toString(),
            summary: e.summary || e.title || 'Reserved',
            start: { dateTime: e.start?.dateTime || e.start },
            end: { dateTime: e.end?.dateTime || e.end }
          })) : [];

          return { id: calendarId, items: formattedEvents };
        } catch (err: any) {
          console.error(`❌ Error en calendario ${calendarId}:`, err.message);
          return { id: calendarId, items: [] };
        }
      })
    );

    return NextResponse.json({ dbBookings, googleEvents });
  } catch (error: any) {
    console.error("🔥 Admin API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}