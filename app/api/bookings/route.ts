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