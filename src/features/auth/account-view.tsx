"use client";

import { AccountHeader } from "./account-header";
import { ProfileSummaryCard } from "./profile-summary-card";
import { AccountLinksCard } from "./account-links-card";
import { AlertPreferencesCard } from "./alert-preferences-card";
import { AccountSupportCard } from "./account-support-card";

export function AccountView() {
  return (
    <div className="flex flex-col">
      <AccountHeader />

      <div className="space-y-3.5 px-4 pt-3.5 pb-24">
        <ProfileSummaryCard />
        <AccountLinksCard />
        <AlertPreferencesCard />
        <AccountSupportCard />
      </div>
    </div>
  );
}
