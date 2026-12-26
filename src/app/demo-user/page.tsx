import React, { Suspense } from "react";
import { VendraWorkspace } from "@/components/VendraWorkspace";

export default function DemoUserPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-slate-500">
          Loading Procurement Analyst (Demo User) Workspace...
        </div>
      }
    >
      <VendraWorkspace forcedRole="demo-user" />
    </Suspense>
  );
}

