import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { createVerifiedDraw } from '@/lib/trustdraw';

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { name, description, entrantCount } = await req.json();

  if (!name || !entrantCount || entrantCount < 2) {
    return NextResponse.json(
      { error: 'Name and entrantCount (min 2) are required' },
      { status: 400 }
    );
  }

  // Free plan: 20 draws/month
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  if (user.plan === 'free') {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const drawsThisMonth = await prisma.draw.count({
      where: { userId: user.id, createdAt: { gte: monthStart } },
    });
    if (drawsThisMonth >= 20) {
      return NextResponse.json(
        { error: 'Free plan limit reached (20 draws/month). Upgrade to paid for unlimited.' },
        { status: 402 }
      );
    }
  }

  // Create draw record
  const draw = await prisma.draw.create({
    data: {
      userId: user.id,
      name,
      description,
      entrantCount,
      status: 'pending',
    },
  });

  try {
    // Call TrustDraw API to get verifiable random number
    const result = await createVerifiedDraw(1, entrantCount);
    const winnerIndex = result.draw.result - 1; // 0-indexed

    // Update draw with result
    const updated = await prisma.draw.update({
      where: { id: draw.id },
      data: {
        status: 'completed',
        winnerIndex,
        drawResult: JSON.stringify(result.draw),
        verificationId: result.draw.verificationHash,
        verificationUrl: `https://tigerdraw.co.uk/verify/${result.draw.verificationHash}`,
      },
    });

    return NextResponse.json({ success: true, draw: updated });
  } catch (error) {
    await prisma.draw.update({
      where: { id: draw.id },
      data: { status: 'failed' },
    });
    return NextResponse.json(
      { error: 'Draw creation failed', details: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  const draws = await prisma.draw.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({ draws });
}
