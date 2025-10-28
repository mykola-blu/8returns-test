"use server";

type UpdateItemInput = {
  itemId: string;
  status: "inspected" | string;
};

export async function updateItemStatus({ itemId, status }: UpdateItemInput): Promise<void> {
  const baseUrl = process.env.EIGHTRETURNS_API_BASE_URL || "";
  const password = process.env.EIGHTRETURNS_API_PASSWORD || "";
  const apiKey = process.env.EIGHTRETURNS_API_KEY || "";
  const url = `${baseUrl.replace(/\/$/, "")}/items/${encodeURIComponent(itemId)}`;

  const response = await fetch(url, {
    body: JSON.stringify({ status }),
    headers: {
      Accept: "application/json",
      Authorization: `Bearer token="${password}", api_key="${apiKey}"`,
      "Content-Type": "application/json",
    },
    method: "PATCH",
    next: { revalidate: 0 },
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`Failed to update item: ${response.status} ${response.statusText} ${body}`.trim());
  }
}


