"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { updateUserAlertPreferences } from "@/services/auth.api";
import { cn } from "@/lib/utils";

export function AlertPreferencesCard() {
  const queryClient = useQueryClient();
  const { user, setUser, updateAlertPreferences } = useAuthStore();

  const alertPreferences = user?.alertPreferences ?? {
    pushAlerts: true,
    emailAlerts: true,
  };

  const prefsMutation = useMutation({
    mutationFn: updateUserAlertPreferences,
    onSuccess: (updatedUser) => {
      setUser(updatedUser);
      void queryClient.invalidateQueries({ queryKey: ["current-user"] });
    },
  });

  const togglePush = () => {
    const next = !alertPreferences.pushAlerts;
    updateAlertPreferences({ ...alertPreferences, pushAlerts: next });
    prefsMutation.mutate({ pushAlerts: next });
  };

  const toggleEmail = () => {
    const next = !alertPreferences.emailAlerts;
    updateAlertPreferences({ ...alertPreferences, emailAlerts: next });
    prefsMutation.mutate({ emailAlerts: next });
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <h3 className="text-xs font-extrabold text-slate-900">
        Alert Preferences
      </h3>

      <div className="mt-3 space-y-3">
        <label className="flex cursor-pointer items-center justify-between">
          <span className="text-xs font-medium text-slate-700">
            Price Drop Push Alerts
          </span>
          <button
            type="button"
            role="checkbox"
            aria-checked={alertPreferences.pushAlerts}
            disabled={prefsMutation.isPending}
            onClick={togglePush}
            className={cn(
              "flex h-4 w-4 items-center justify-center rounded border transition",
              alertPreferences.pushAlerts
                ? "border-[#5B21B6] bg-[#5B21B6] text-white"
                : "border-slate-300 bg-white"
            )}
          >
            {alertPreferences.pushAlerts && (
              <Check className="h-3 w-3 stroke-[3]" />
            )}
          </button>
        </label>

        <label className="flex cursor-pointer items-center justify-between">
          <span className="text-xs font-medium text-slate-700">
            Target Price Email Alerts
          </span>
          <button
            type="button"
            role="checkbox"
            aria-checked={alertPreferences.emailAlerts}
            disabled={prefsMutation.isPending}
            onClick={toggleEmail}
            className={cn(
              "flex h-4 w-4 items-center justify-center rounded border transition",
              alertPreferences.emailAlerts
                ? "border-[#5B21B6] bg-[#5B21B6] text-white"
                : "border-slate-300 bg-white"
            )}
          >
            {alertPreferences.emailAlerts && (
              <Check className="h-3 w-3 stroke-[3]" />
            )}
          </button>
        </label>
      </div>
    </div>
  );
}
