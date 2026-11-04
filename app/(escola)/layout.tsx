import React from 'react';

export default function EscolaRouteGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900">
      {children}
    </div>
  );
}
