import { Suspense } from "react";
import GalleryClient from "@/components/GalleryClient";

export default function GalleryPage() {
  return (
    <Suspense fallback={<div className="px-6 py-20 text-center text-muted">Loading gallery…</div>}>
      <GalleryClient />
    </Suspense>
  );
}
