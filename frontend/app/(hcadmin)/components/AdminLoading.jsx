"use client";

import Image from "next/image";

export default function AdminLoading() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-[#f2f5fa]"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <span
            className="absolute inset-0 animate-spin rounded-full border-4 border-[#013486]/10 border-t-[#00a9d8]"
            aria-hidden="true"
          />
          <Image
            src="/logo.png"
            alt="H & C Limited"
            width={64}
            height={64}
            priority
            className="h-14 w-14 animate-pulse object-contain"
          />
        </div>
      </div>
    </main>
  );
}
