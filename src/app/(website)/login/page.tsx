import { Suspense } from "react";
import { LoginView } from "@/features/auth/login-view";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
          Loading...
        </div>
      }
    >
      <LoginView />
    </Suspense>
  );
}
