"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center pt-32">
      <p className="text-[11px] uppercase tracking-[0.2em] text-warm-muted mb-4">
        Something went wrong
      </p>
      <h1 className="font-display text-3xl md:text-4xl mb-4 text-warm-900">
        We hit an unexpected error
      </h1>
      <p className="text-warm-700 max-w-md mb-8 leading-relaxed">
        Please try again. If the problem continues, contact us directly to book
        your appointment.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button onClick={reset}>Try again</Button>
        <Button asChild variant="secondary">
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
    </div>
  );
}
