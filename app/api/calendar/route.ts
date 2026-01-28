import { NextRequest, NextResponse } from "next/server";
import { google } from 'googleapis';
import ICAL from 'ical.js';

export const runtime = 'nodejs';

const getGoogleAuth = () => {
  const serviceAccountJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!serviceAccountJson) throw new Error('Google service account JSON not found');
  
  const serviceAccount = JSON.parse(serviceAccountJson);
  
  return new google.auth.JWT({
    email: serviceAccount.client_email,
    key: serviceAccount.private_key.replace(/\\n/g, '\n'),
    scopes: ['https://www.googleapis.com/auth/calendar'],
  });
};

// Instancia de calendario
const auth = getGoogleAuth();
const calendar = google.calendar({ version: 'v3', auth });

async function getBookedDates(calendarId: string) {
  const isIcalUrl = calendarId.startsWith('http');
  
  if (isIcalUrl) {
    try {
      const response = await fetch(calendarId);
      const text = await response.text();
      const jcalData = ICAL.parse(text);
      const comp = new ICAL.Component(jcalData);
      const vevents = comp.getAllSubcomponents('vevent');

      return vevents.map(event => {
        const icalEvent = new ICAL.Event(event);
        return {
          start: icalEvent.startDate.toJSDate().toISOString(),
          end: icalEvent.endDate.toJSDate().toISOString(),
          summary: icalEvent.summary || 'Ocupado',
        };
      });
    } catch (err) {
      console.error("Error parseando ICAL externo:", err);
      return [];
    }
  }

  // Google Calendar API
  const res = await calendar.events.list({
    calendarId,
    timeMin: new Date().toISOString(),
    singleEvents: true,
    orderBy: 'startTime',
  });

  return (res.data.items || []).map((event) => ({
    start: event.start?.dateTime || event.start?.date,
    end: event.end?.dateTime || event.end?.date,
    summary: event.summary,
  }));
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const calendarId = searchParams.get('calendarId');

  if (!calendarId) {
    return NextResponse.json({ message: 'Missing calendarId' }, { status: 400 });
  }

  try {
    const bookedDates = await getBookedDates(calendarId);
    return NextResponse.json(bookedDates);
  } catch (error: any) {
    console.error("Error en API Calendar:", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cabanaId, startDate, endDate, summary } = body;

    const calendarIds: Record<string, string | undefined> = {
      '1': process.env.NEXT_PUBLIC_CALENDAR_ID_CABANA1,
      '2': process.env.NEXT_PUBLIC_CALENDAR_ID_CABANA2,
      '3': process.env.NEXT_PUBLIC_CALENDAR_ID_CABANA3,
    };

    const calendarId = calendarIds[cabanaId];
    if (!calendarId) return NextResponse.json({ message: 'Invalid Cabana ID' }, { status: 400 });

    const formattedStartDate = new Date(startDate).toISOString().split('T')[0];
    const dateEnd = new Date(endDate);
    dateEnd.setDate(dateEnd.getDate() + 1);
    const formattedEndDate = dateEnd.toISOString().split('T')[0];

    const res = await calendar.events.insert({
      calendarId,
      requestBody: {
        summary,
        start: { date: formattedStartDate, timeZone: 'America/Bogota' },
        end: { date: formattedEndDate, timeZone: 'America/Bogota' },
      },
    });

    return NextResponse.json(res.data, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}