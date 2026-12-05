import { cookies, headers } from "next/headers";
import { messages, type Lang } from "./messages";

export function isLang(value: string | null | undefined): value is Lang {
  return value === "fr" || value === "en";
}

export async function getLang(): Promise<Lang> {
  const cookieStore = await cookies();
  const cookie = cookieStore.get("ye-lang")?.value;
  if (isLang(cookie)) return cookie;

  const headersList = await headers();
  const acceptLanguage = headersList.get("accept-language")?.toLowerCase() ?? "";
  return acceptLanguage.startsWith("en") ? "en" : "fr";
}

export async function getDict() {
  return messages[await getLang()];
}
