/**
 * Single source of truth for the numbers and addresses the site hands out.
 *
 * These were previously hard-coded in several places and had drifted apart:
 * the footer dialled ...58272, the live WhatsApp float opened ...58273, and
 * WhatsAppFloating.tsx carried ...58271. Anything that needs to reach a human
 * should import from here so there is only ever one number to correct.
 */

/** WhatsApp business line, international format, no '+' or spaces. */
export const WHATSAPP_NUMBER = "919201958274";

/**
 * THE published phone number. From 25 Dec 2026 exactly one number appears on
 * every Govindani property — the IVR line +91 90910 20020, which fans out to
 * whoever is free. Sujeet: "only this particular number will be visible
 * everywhere, in every advertisement, in every possible manner."
 *
 * It replaced 58274, 58271 and 58273, which are now legacy and must not be
 * printed as contact numbers. Do NOT point WhatsApp at it: an IVR line cannot
 * receive WhatsApp, so WHATSAPP_NUMBER above and WHATSAPP_BOT_NUMBER below
 * deliberately stay on their own lines.
 */
export const PHONE_TEL = "+919091020020";
export const PHONE_DISPLAY = "+91 90910 20020";

/**
 * Kept as aliases so nothing breaks: the site used to offer a second number to
 * call. There is only one now, so both entries resolve to it. New code should
 * use PHONE_TEL / PHONE_DISPLAY and ignore these.
 */
export const PHONE_TEL_2 = PHONE_TEL;
export const PHONE_DISPLAY_2 = PHONE_DISPLAY;

/** The published line. A single entry on purpose — see PHONE_TEL above. */
export const PHONE_LINES = [{ tel: PHONE_TEL, display: PHONE_DISPLAY }] as const;

/**
 * WhatsApp BOT line (+91 92019 58278) — the number wired to our automated
 * assistant/guided flow on the Cloudflare Worker. Click-to-chat buttons point
 * HERE (not the human sales line) so a tap opens a conversation the bot greets,
 * qualifies and hands to sales. Kept separate from WHATSAPP_NUMBER on purpose.
 */
export const WHATSAPP_BOT_NUMBER = "919201958278";

/** Default opener that makes the bot start its friendly welcome flow. */
export const WHATSAPP_BOT_MESSAGE = "Hi! I want to know more about your websites.";

/** Builds a wa.me link to the BOT line with an optional prefilled message. */
export const whatsappBotLink = (message?: string) => {
  const base = `https://wa.me/${WHATSAPP_BOT_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const SUPPORT_EMAIL = "support@govindaniit.org";

/** Builds a wa.me link with an optional prefilled message. */
export const whatsappLink = (message?: string) => {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

/** Google Maps link for the Pune office. */
export const MAPS_URL =
  "https://www.google.com/maps/dir//Govindani+Infotech+Pvt.+Ltd.,+2nd+Floor,+Landmark+plaza,+206,+Satara+Rd,+Pune,+Maharashtra+411009";
