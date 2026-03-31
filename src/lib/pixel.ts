/**
 * Facebook Pixel + Meta Conversions API utilities
 * Fires events server-side and client-side for maximum reach.
 */

const PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID!;
const ACCESS_TOKEN = process.env.FACEBOOK_CONVERSIONS_API_TOKEN!;
const API_URL = 'https://graph.facebook.com/v21.0';

interface PixelEvent {
  event_name: string;
  event_time: number;
  user_data: {
    email?: string;
    fbc?: string;
    fbp?: string;
  };
  custom_data?: {
    content_category?: string;
    content_name?: string;
    value?: number;
    currency?: string;
  };
  event_source_url?: string;
  action_source: 'website';
}

/**
 * Fire a Meta Conversions API event server-side.
 * Safe to call from API routes — doesn't block the response.
 */
export async function firePixelEventServer(
  eventName: string,
  userEmail?: string,
  customData: Record<string, unknown> = {}
) {
  if (!PIXEL_ID || !ACCESS_TOKEN) {
    console.warn('[Pixel] Missing PIXEL_ID or ACCESS_TOKEN — skipping event');
    return;
  }

  const event: PixelEvent = {
    event_name: eventName,
    event_time: Math.floor(Date.now() / 1000),
    user_data: {
      email: userEmail,
    },
    custom_data: customData as PixelEvent['custom_data'],
    action_source: 'website',
  };

  // Fire and forget — don't block the response
  fetch(`${API_URL}/${PIXEL_ID}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      data: [event],
      access_token: ACCESS_TOKEN,
    }),
  }).catch((err) => console.error('[Pixel] Event failed:', err.message));
}

// Event names
export const PixelEvents = {
  PAGE_VIEW: 'PageView',
  DRAW_CREATED: 'DrawCreated',
  DRAW_COMPLETED: 'DrawCompleted',
  VERIFICATION_VIEWED: 'VerificationViewed',
  CTA_CLICKED: 'CTAClicked',
  SIGNUP_COMPLETE: 'CompleteRegistration',
} as const;
