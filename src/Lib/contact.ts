export type ContactTopic =
  | "delivery"
  | "rider"
  | "business"
  | "press"
  | "other";

export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  topic: ContactTopic;
  message: string;
  /** Honeypot field — must stay empty for a human. */
  website?: string;
}

const API_BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");

export async function submitContactMessage(
  data: ContactMessage,
): Promise<{ success: true } | { error: string }> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  } catch {
    return {
      error:
        "We couldn't reach the server. Check your connection, or call +234 916 503 2925.",
    };
  }

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    return {
      error:
        typeof body.error === "string"
          ? body.error
          : "Something went wrong. Please call +234 916 503 2925.",
    };
  }

  return { success: true };
}
