import React, { Suspense } from "react";
import { VendraWorkspace } from "@/components/VendraWorkspace";

export default function DemoAdminPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-slate-500">
          Loading CISO / Risk Admin (Demo Admin) Workspace...
        </div>
      }
    >
      <VendraWorkspace forcedRole="demo-admin" />
    </Suspense>
  );
}

