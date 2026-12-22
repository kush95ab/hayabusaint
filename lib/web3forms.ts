const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export async function sendWeb3FormsEmail(fields: { subject: string } & Record<string, string>) {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  if (!accessKey) {
    throw new Error("Form service is not configured.");
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      from_name: "Hayabusa Website",
      ...fields,
    }),
  });

  const result = (await response.json().catch(() => null)) as
    | { success?: boolean; message?: string }
    | null;

  if (!response.ok || !result?.success) {
    throw new Error(result?.message || "Failed to send message.");
  }
}
