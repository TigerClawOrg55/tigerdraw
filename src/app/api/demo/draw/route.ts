import { NextRequest, NextResponse } from 'next/server';
import { createVerifiedDraw } from '@/lib/trustdraw';

export async function POST(req: NextRequest) {
  try {
    const result = await createVerifiedDraw(1, 100);
    return NextResponse.json({
      success: true,
      draw: {
        randomNumber: result.draw.randomNumber,
        result: result.draw.result,
        verificationHash: result.draw.verificationHash,
        verificationUrl: `https://tigerdraw.co.uk/verify/${result.draw.verificationHash}`,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Demo draw failed', details: (error as Error).message },
      { status: 500 }
    );
  }
}
