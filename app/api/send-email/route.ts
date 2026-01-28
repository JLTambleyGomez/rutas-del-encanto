import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    // En App Router extraemos el body con .json()
    const { to, subject, message } = await req.json();

    if (!to || !subject || !message) {
      return NextResponse.json(
        { error: 'Faltan campos obligatorios (to, subject, message)' },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: 'Reserva Iku Amazonas <no-reply@reservaiku.com>',
      to: [to],
      subject,
      html: `
        <div style="font-family: sans-serif; line-height: 1.5; color: #333;">
          ${message}
        </div>
      `,
    });

    if (error) {
      console.error('❌ Error de Resend:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data }, { status: 200 });

  } catch (err) {
    console.error('🔥 Error interno en send-email:', err);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}