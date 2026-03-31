/**
 * TrustDraw API client
 * Uses the upstream TrustDraw platform as the RNG provider.
 * In production: points to api.trustdraw.com
 * In dev: points to local TrustDraw MVP (localhost:3001)
 */

const API_KEY = process.env.TRUSTDRAW_API_KEY!;
const API_URL = process.env.TRUSTDRAW_API_URL || 'http://localhost:3001/api';

interface TrustDrawDrawResponse {
  success: boolean;
  draw: {
    id: string;
    randomNumber: number;
    min: number;
    max: number;
    result: number;
    verificationHash: string;
    signature: string;
    timestamp: string;
  };
}

interface VerificationResponse {
  valid: boolean;
  drawId: string;
  verificationHash: string;
  originalResult: number;
}

/**
 * Create a new verified draw via TrustDraw API.
 * @param min - Minimum number (usually 1)
 * @param max - Maximum number (entrant count)
 */
export async function createVerifiedDraw(
  min: number,
  max: number
): Promise<TrustDrawDrawResponse> {
  const response = await fetch(`${API_URL}/v1/draw/random`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({ min, max }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`TrustDraw API error ${response.status}: ${error}`);
  }

  return response.json();
}

/**
 * Verify a draw result against its hash — proves it hasn't been tampered with.
 */
export async function verifyDrawResult(
  drawId: string,
  verificationHash: string,
  result: number
): Promise<VerificationResponse> {
  const response = await fetch(`${API_URL}/v1/draw/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({ drawId, verificationHash, result }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`TrustDraw verify error ${response.status}: ${error}`);
  }

  return response.json();
}

/**
 * Get the public verification URL for a draw.
 */
export function getVerificationUrl(verificationId: string): string {
  return `https://tigerdraw.co.uk/verify/${verificationId}`;
}
