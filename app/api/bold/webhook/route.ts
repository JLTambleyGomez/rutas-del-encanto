import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { status, order_id, metadata } = body;

    console.log(body)
    // Solo actuamos si el pago fue aprobado
    if (status === 'approved' && metadata) {
      console.log(`✅ Pago aprobado: ${order_id}. Procesando reserva y email...`);

      const { cabanaId, startDate, endDate, summary, userEmail, userName } = metadata;
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

      // 1. Crear evento en Google Calendar
      const calendarPromise = fetch(`${baseUrl}/api/calendar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cabanaId, startDate, endDate, summary }),
      });

      // 2. Enviar Email de confirmación vía Resend
      const emailPromise = fetch(`${baseUrl}/api/send-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: userEmail,
          subject: '¡Tu reserva en Iku Amazonas está confirmada!',
          message: `
            <h1>¡Hola ${userName}!</h1>
            <p>Gracias por tu pago. Tu reserva ha sido confirmada con éxito.</p>
            <ul>
              <li><strong>Cabaña:</strong> ${cabanaId}</li>
              <li><strong>Check-in:</strong> ${new Date(startDate).toLocaleDateString()}</li>
              <li><strong>Check-out:</strong> ${new Date(endDate).toLocaleDateString()}</li>
              <li><strong>Orden de pago:</strong> ${order_id}</li>
            </ul>
            <p>¡Te esperamos en la selva!</p>
          `
        }),
      });

      // Ejecutamos ambos en paralelo para no perder tiempo
      await Promise.all([calendarPromise, emailPromise]);
      
      console.log(calendarPromise, emailPromise)
      console.log(`🚀 Todo procesado para la orden ${order_id}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error: any) {
    console.error('❌ Error en Webhook de Bold:', error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}