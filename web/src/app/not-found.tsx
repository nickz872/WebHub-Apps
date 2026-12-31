// Shown for any address that doesn't exist.

import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="py-24">
      <h1 className="text-4xl font-bold tracking-tight">This page isn&apos;t here.</h1>
      <p className="mt-4 text-mist">It may have moved, or the address may have a typo.</p>
      <div className="mt-8">
        <Button href="/">Back to the homepage</Button>
      </div>
    </div>
  );
}
