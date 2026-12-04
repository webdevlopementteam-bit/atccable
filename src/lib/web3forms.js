// Web3Forms sends every enquiry to the inbox the access key was created with.
// The key is meant to be public (it can only send to that inbox), so it can live in client code.
export const WEB3FORMS_ACCESS_KEY = "a7444e2f-337d-4aa7-a149-8f7a4deb0b37";

// Set once a visitor has seen the popup or sent any enquiry in this tab.
export const POPUP_SEEN_KEY = "atc-enquiry-popup-seen";

export function markPopupSeen() {
  try {
    sessionStorage.setItem(POPUP_SEEN_KEY, "1");
  } catch {}
}

// Posts the form with fetch, so the visitor never leaves the site for the Web3Forms page.
// Returns { ok: true } or { ok: false, message }.
export async function sendEnquiry(fields) {
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, from_name: "ATC Cable Pro website", ...fields }),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.success) return { ok: true };
    return { ok: false, message: json.message || "Something went wrong. Please try again." };
  } catch {
    return { ok: false, message: "Could not send. Check your internet connection and try again." };
  }
}
