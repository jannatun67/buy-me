"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { fetchCurrentUser } from "@/services/auth.api";
import { useAuthStore } from "@/stores/auth.store";
import { ROUTES } from "@/constants/routes";
import { DesktopNavbar } from "@/components/layout/desktop-navbar";
import { ProfileSummaryCard } from "./profile-summary-card";
import { AccountLinksCard } from "./account-links-card";
import { AlertPreferencesCard } from "./alert-preferences-card";
import { AccountSupportCard } from "./account-support-card";

export function DesktopAccountView() {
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
    <div className="hidden min-h-[1024px] flex-col bg-[#F8FAFC] text-[#172033] md:flex">
      <DesktopNavbar activeNav="none" />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-[24px] leading-8 font-bold tracking-[-0.4px] text-[#172033] sm:text-[32px] sm:leading-10 sm:tracking-[-0.6px]">
            Account
          </h1>
          <p className="mt-1 text-[14px] leading-5 text-[#475569]">
            Manage your profile, alert preferences, saved items, and support.
          </p>
        </div>

        {!hasHydrated ? (
          <div className="rounded-[16px] border border-[#E2E8F0] bg-white py-8 text-center text-[14px] leading-5 text-[#475569]">
            Loading account...
          </div>
        ) : !accessToken ? (
          <div className="grid items-start gap-6 md:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-[340px_minmax(0,1fr)]">
            <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E8FF] text-sm font-extrabold text-[#6D28D9]">
                BM
              </div>
              <h2 className="mt-4 text-base font-extrabold text-slate-900">
                Sign in to your Buy Me account
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Save products, track price drops, and receive BDT deal alerts.
              </p>
              <Link
                href={ROUTES.LOGIN}
                className="mt-5 inline-flex h-9 items-center justify-center rounded-lg bg-[#5B21B6] px-5 text-xs font-semibold text-white transition hover:bg-[#4C1D95]"
              >
                Sign In / Register
              </Link>
            </div>

            <div className="flex flex-col gap-6">
              <AccountLinksCard />
              <AccountSupportCard />
            </div>
          </div>
        ) : (
          <div className="grid items-start gap-6 md:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-[340px_minmax(0,1fr)]">
            <aside className="flex flex-col gap-6">
              <ProfileSummaryCard />
              <AccountLinksCard />
            </aside>

            <section className="flex flex-col gap-6">
              <AlertPreferencesCard />
              <AccountSupportCard />
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
