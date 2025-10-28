"use server";

type ReturnItem = {
  id: string;
  name: string;
  quantity: number;
  status: string;
};

type ReturnData = {
  id: string;
  items: ReturnItem[];
  order_name: string;
};

type ReturnResponse = {
  customer_returns: ReturnData[];
};

export async function fetchReturnByOrderName(orderName: string): Promise<ReturnData> {
  const baseUrl = process.env.EIGHTRETURNS_API_BASE_URL || "";
  const password = process.env.EIGHTRETURNS_API_PASSWORD || "";
  const apiKey = process.env.EIGHTRETURNS_API_KEY || "";

  const url = `${baseUrl.replace(/\/$/, "")}/v1/customer_returns`;

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer token="${password}", api_key="${apiKey}"`,
    },
    method: "GET",
    next: { revalidate: 0 },
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`Failed to fetch returns: ${response.status} ${response.statusText} ${body}`.trim());
  }

  const data = (await response.json()) as ReturnResponse;
  const returnData = data.customer_returns.find(({ order_name }) => order_name === orderName);
  if (!returnData) {
    throw new Error(`Return not found for order name: ${orderName}`);
  }
  return returnData;
}


