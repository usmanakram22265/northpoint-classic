"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { shared } from "@/content/shared";

/**
 * The GHL chat bubble. The loader is injected once the page is idle after
 * load (lazyOnload), so it never blocks first paint or the LCP image; Next
 * keeps it to one script tag (by its src) across client-side route changes.
 * No id: GHL copies the script's id onto its own <chat-widget> element.
 * Not on the excluded paths (the review survey).
 *
 * The empty `data-chat-bubble` marker is in the server HTML, so the phone
 * booking bar reserves the bubble's slot from the first paint and nothing
 * moves when the widget arrives.
 */
export function ChatWidget() {
  const pathname = usePathname();
  const chat = shared.ghl.chat;
  if ((chat.excludePaths as readonly string[]).includes(pathname)) return null;
  return (
    <>
      <span data-chat-bubble hidden />
      <Script
        src={chat.script}
        strategy="lazyOnload"
        data-resources-url={chat.resourcesUrl}
        data-widget-id={chat.widgetId}
      />
    </>
  );
}
