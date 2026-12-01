import { CalendarCheck, Phone } from "lucide-react";
import { shared } from "@/content/shared";
import { homeLink, telHref } from "@/lib/format";
import { MobileBarController } from "@/components/layout/MobileBarController";

/**
 * Fixed bar on phones and small tablets: book first (red fill), call second
 * (white outline, as blue fails on the dark band). Plain links. It slides up
 * once the page has scrolled past the sentinel and away while the keyboard
 * is open (MobileBarController); without JavaScript it is always there.
 * Where the chat bubble shows, the bar keeps an empty slot at its end for it
 * and Call becomes a round icon (`.bar-row` in globals.css).
 */
export function MobileBar() {
  return (
    <>
      <span aria-hidden data-bar-sentinel className="bar-sentinel" />
      <nav
        id="mobile-bar"
        aria-label="Quick contact"
        className="mobile-bar on-dark fixed bottom-0 end-0 start-0 z-bar bg-band pb-[env(safe-area-inset-bottom)] shadow-bar lg:hidden"
      >
        <div className="bar-row flex h-bar items-center gap-2 px-3">
          <a
            href={homeLink("#book")}
            data-booking
            data-track="booking-click"
            data-track-location="mobile-bar"
            className="bar-book press flex min-h-tap grow-[2] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-red px-4 font-display text-base font-semibold text-on-color shadow-cta hover:bg-red-dark active:bg-red-dark"
          >
            <CalendarCheck
              aria-hidden
              className="bar-book-icon size-5 shrink-0"
              strokeWidth={2.25}
            />
            <span>{shared.cta.book}</span>
          </a>
          <a
            href={telHref}
            aria-label={shared.cta.call}
            data-track="phone-click"
            data-track-location="mobile-bar"
            className="bar-call press flex min-h-tap grow items-center justify-center gap-2 rounded-full border border-on-band-soft px-4 font-display text-base font-semibold text-on-band hover:bg-band-raised active:bg-band-raised"
          >
            <Phone aria-hidden className="size-5 shrink-0" strokeWidth={2.25} />
            <span className="bar-call-label">{shared.cta.callShort}</span>
          </a>
        </div>
      </nav>
      <MobileBarController />
      <noscript>
        <style>{".mobile-bar{transform:none}"}</style>
      </noscript>
    </>
  );
}
