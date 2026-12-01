/**
 * External destination for every "Apply" CTA across the site.
 * Now points to the in-site registration page /apply.
 * To revert to a direct WhatsApp link, swap APPLY_URL back to CONTACT_WHATSAPP_URL.
 */

export const CONTACT_PHONE_RAW = "237683190489";
export const CONTACT_PHONE_DISPLAY = "+237 683 190 489";
export const CONTACT_EMAIL = "labs@invollv.com";
export const CONTACT_WHATSAPP_URL = `https://wa.me/${CONTACT_PHONE_RAW}`;

/** Every "Apply now" / "Apply for this course" button across the site points here. */
export const APPLY_URL = "/apply";

/** Public invite link to the Invollv Labs WhatsApp community. */
export const WHATSAPP_COMMUNITY_URL =
  "https://chat.whatsapp.com/H1xx8FomBARLGLy0MJdSm3?s=cl&p=a&ilr=1&amv=1";

/**
 * Web3Forms access key for the contact form and the apply form.
 *
 * Get yours (free, no card) at https://web3forms.com:
 *   1. Enter labs@invollv.com.
 *   2. Confirm via the email they send.
 *   3. Copy the access key shown on the dashboard.
 *   4. Paste it in below and save.
 *
 * The key is intentionally public, it just identifies which mailbox a
 * submission belongs to. Leaving it empty disables the form (the UI will
 * surface a friendly setup message instead of silently failing).
 */
export const WEB3FORMS_ACCESS_KEY = "a00014cf-3c5f-47d5-b302-c37e5c0aeb65";
