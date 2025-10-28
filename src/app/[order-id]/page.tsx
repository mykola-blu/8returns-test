import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchReturnByOrderName } from "@/actions/fetch-return";
import { updateItemStatus } from "@/actions/update-item";

type Props = {
  params: { "order-id": string };
};

export default async function OrderPage({ params }: Props) {
  const orderNumber = params["order-id"];
  const data = await fetchReturnByOrderName(orderNumber);

  async function markInspected(formData: FormData) {
    "use server";
    const itemId = String(formData.get("item-id") || "");
    if (!itemId) return;
    await updateItemStatus({ itemId, status: "inspected" });
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Order {orderNumber}</h1>
        <Button asChild variant="outline">
          <Link href="/">Return to the scanner</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {data.items.map((item) => (
          <Card key={item.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between gap-2">
                <span>{item.name}</span>
                <Badge variant={item.status === "inspected" ? "default" : "secondary"}>
                  {item.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between gap-4">
              <div className="text-sm text-muted-foreground">
                <div>Item ID: {item.id}</div>
                <div>Quantity: {item.quantity}</div>
              </div>
              <form action={markInspected} className="flex items-center gap-2">
                <input type="hidden" name="item-id" value={item.id} />
                <Button type="submit" disabled={item.status === "inspected"}>
                  Inspection complete
                </Button>
              </form>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}


