import { Suspense } from "react";
import Studio from "@/components/Studio";

// Studio reads ?pack= from the URL, so it renders on the client inside a Suspense boundary.
export default function Page() {
  return (
    <Suspense fallback={<div className="h-[100dvh] bg-slate-950" />}>
      <Studio />
    </Suspense>
  );
}
