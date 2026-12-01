import { shared } from "@/content/shared";

/**
 * /google-review: a temporary (307) redirect to Google's "write a review" box
 * for the Place ID in content/shared.ts. Temporary, so browsers never keep it
 * once the Place ID changes. No page, no layout: the redirect only.
 */
export function GET() {
  const { writeUrl, placeId } = shared.googleReview;
  return new Response(null, {
    status: 307,
    headers: { Location: `${writeUrl}${placeId}` },
  });
}
