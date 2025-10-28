'use client';

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: Props) {
  const router = useRouter();
  const message = error?.message || "Something went wrong.";
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center gap-6 p-6 text-center sm:p-10">
        <h1 className="text-2xl font-semibold">An error occurred</h1>
        <p className="text-muted-foreground">{message}</p>
        <Button
          onClick={() => {
            reset();
            router.push("/");
          }}
        >
          Return to the scanner
        </Button>
      </main>
    </div>
  );
}


