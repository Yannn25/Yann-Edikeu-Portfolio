"use server";

export type ContactError =
  | "invalid_name"
  | "invalid_email"
  | "invalid_message"
  | "server_error"
  | "api_error"
  | "network_error";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; error: ContactError };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const honeypot = String(formData.get("company") ?? "").trim();

  if (honeypot) {
    return { status: "success" };
  }

  if (name.length < 2) return { status: "error", error: "invalid_name" };
  if (!EMAIL_PATTERN.test(email)) {
    return { status: "error", error: "invalid_email" };
  }
  if (message.length < 10) {
    return { status: "error", error: "invalid_message" };
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    console.error("WEB3FORMS_ACCESS_KEY is missing");
    return { status: "error", error: "server_error" };
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        message,
        subject: `Portfolio — message de ${name}`,
      }),
    });

    const data = (await response.json()) as { success?: boolean };
    return data.success
      ? { status: "success" }
      : { status: "error", error: "api_error" };
  } catch (error) {
    console.error("Web3Forms error:", error);
    return { status: "error", error: "network_error" };
  }
}
