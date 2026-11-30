import { siteConfig, SHOW_WHATSAPP } from "@/constants/site";

export function WhatsAppButton() {
  // Hidden until a real number is configured — flip SHOW_WHATSAPP in
  // constants/site.ts to bring it back. Nothing here is deleted.
  if (!SHOW_WHATSAPP) return null;

  return (
    <a
      href={siteConfig.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Admission Counselor on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] shadow-lg transition-transform hover:scale-105"
    >
      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-md bg-brand-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
        Chat with Admission Counselor
      </span>
      <svg viewBox="0 0 32 32" fill="#fff" width="29" height="29" aria-hidden="true">
        <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.7 4.607 1.902 6.475L4 29l7.73-1.858A11.94 11.94 0 0 0 16.001 27C22.628 27 28 21.627 28 15S22.628 3 16.001 3zm0 21.75c-1.996 0-3.85-.58-5.414-1.578l-.388-.243-4.59 1.104 1.128-4.472-.253-.399A9.71 9.71 0 0 1 6.25 15c0-5.376 4.375-9.75 9.751-9.75S25.75 9.624 25.75 15 21.377 24.75 16.001 24.75zm5.36-7.297c-.294-.147-1.74-.858-2.01-.956-.27-.098-.467-.147-.663.147-.196.294-.76.956-.932 1.152-.171.196-.343.22-.637.073-.294-.147-1.24-.457-2.362-1.457-.873-.779-1.463-1.74-1.634-2.034-.171-.294-.018-.453.129-.6.132-.132.294-.343.441-.514.147-.171.196-.294.294-.49.098-.196.049-.368-.024-.514-.073-.147-.663-1.6-.909-2.19-.24-.575-.483-.497-.663-.506-.171-.008-.368-.01-.564-.01-.196 0-.514.073-.784.368-.27.294-1.03 1.007-1.03 2.456s1.054 2.848 1.201 3.044c.147.196 2.075 3.167 5.03 4.44.703.303 1.251.484 1.679.62.705.224 1.347.192 1.854.117.566-.085 1.74-.712 1.985-1.4.245-.688.245-1.278.171-1.4-.073-.122-.269-.196-.563-.343z" />
      </svg>
    </a>
  );
}
