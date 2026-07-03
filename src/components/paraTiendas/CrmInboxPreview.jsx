"use client";

import Image from "next/image";
import { useState } from "react";

export default function CrmInboxPreview() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200/80 bg-[#f4f6f8]">
      <div className="absolute top-3 left-3 z-20 flex items-center gap-2 bg-[#1a56db] text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-lg">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        CRM Bicify · WhatsApp e Instagram
      </div>

      {!imgError ? (
        <Image
          src="/images/crm-inbox.png"
          alt="Inbox del CRM Bicify con WhatsApp e Instagram integrados"
          width={1024}
          height={485}
          quality={100}
          unoptimized
          className="w-full h-auto block mx-auto"
          style={{ maxWidth: 1024 }}
          priority
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="aspect-video flex items-center justify-center text-gray-400 text-sm">
          Agregar crm-inbox.png en public/images/
        </div>
      )}
    </div>
  );
}
