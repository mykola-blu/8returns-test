import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fetchReturnByOrderName } from "@/actions/fetch-return";

async function checkOrder(formData: FormData) {
  "use server";
  const value = String(formData.get("order-number") || "").trim();
  if (!value) {
    return;
  }
  // Validate existence by fetching; ignore body, just ensure 2xx
  await fetchReturnByOrderName(value);
  redirect(`/${encodeURIComponent(value)}`);
}

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col gap-8 p-6 sm:p-10">
        <form action={checkOrder} className="flex w-full flex-col gap-2">
          <Label htmlFor="order-number">Order number</Label>
          <div className="flex w-full items-center gap-2">
            <Input
              id="order-number"
              name="order-number"
              placeholder="Scan or enter order number"
              className="h-12 text-lg"
              autoFocus
            />
            <Button type="submit" className="h-12 px-6 text-lg">
              Check
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
