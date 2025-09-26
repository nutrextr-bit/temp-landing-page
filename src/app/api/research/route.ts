import { NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, feedback } = body;

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required.' }, { status: 400 });
    }

    const newResearchParticipant = await prisma.researchParticipant.create({
      data: { name, email, feedback },
    });

    // Placeholder for email notification logic
    console.log(`Email notification logic for ${email} goes here.`);

    return NextResponse.json(newResearchParticipant, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'An error occurred while processing your request.' }, { status: 500 });
  }
}