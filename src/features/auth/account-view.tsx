"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { fetchCurrentUser } from "@/services/auth.api";
import { useAuthStore } from "@/stores/auth.store";
import { ROUTES } from "@/constants/routes";
import { AccountHeader } from "./account-header";
import { ProfileSummaryCard } from "./profile-summary-card";
import { AccountLinksCard } from "./account-links-card";
import { AlertPreferencesCard } from "./alert-preferences-card";
import { AccountSupportCard } from "./account-support-card";

export function AccountView() {
  const { accessToken, hasHydrated, setUser } = useAuthStore();

  const { data: userProfile } = useQuery({
    queryKey: ["current-user"],
    queryFn: fetchCurrentUser,
    enabled: Boolean(accessToken),
  });

  useEffect(() => {
    if (userProfile) {
      setUser(userProfile);
    }
  }, [userProfile, setUser]);

  return (
    <div className="flex flex-col">
      <AccountHeader />

      <div className="space-y-3.5 px-4 pt-3.5 pb-24">
        {!hasHydrated ? (
          <div className="py-8 text-center text-sm text-slate-500">
            Loading account...
          </div>
        ) : !accessToken ? (
          <>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E8FF] text-sm font-extrabold text-[#6D28D9]">
                BM
              </div>
              <h2 className="mt-3 text-sm font-extrabold text-slate-900">
                Sign in to your Buy Me account
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Save products, track price drops, and receive BDT deal alerts.
              </p>
              <Link
                href={ROUTES.LOGIN}
                className="mt-4 inline-flex h-9 items-center justify-center rounded-lg bg-[#5B21B6] px-5 text-xs font-semibold text-white transition hover:bg-[#4C1D95]"
              >
                Sign In / Register
              </Link>
            </div>

            <AccountLinksCard />
            <AccountSupportCard />
          </>
        ) : (
          <>
            <ProfileSummaryCard />
            <AccountLinksCard />
            <AlertPreferencesCard />
            <AccountSupportCard />
          </>
        )}
      </div>
    </div>
  );
}
