import { Suspense } from "react";
import DownloadContent from "@/components/DownloadContent";

export const metadata = {
  title: "Download Your Game — Shower Prints Co.",
};

export default function DownloadPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-stone-500">
          Verifying your download link…
        </div>
      }
    >
      <DownloadContent />
    </Suspense>
  );
}
