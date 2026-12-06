import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserProfile {
  name: string;
  email: string;
  initials: string;
}

interface AlertPreferences {
  pushAlerts: boolean;
  emailAlerts: boolean;
}

interface UIStoreState {
  profile: UserProfile;
  alertPreferences: AlertPreferences;
  updateProfile: (name: string, email: string) => void;
  togglePushAlerts: () => void;
  toggleEmailAlerts: () => void;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export const useUIStore = create<UIStoreState>()(
  persist(
    (set) => ({
      profile: {
        name: "Tanvir Ahmed",
        email: "tanvir.dhaka@gmail.com",
        initials: "TA",
      },
      alertPreferences: {
        pushAlerts: true,
        emailAlerts: true,
      },
      updateProfile: (name, email) =>
        set({
          profile: {
            name,
            email,
            initials: getInitials(name) || "U",
          },
        }),
      togglePushAlerts: () =>
        set((state) => ({
          alertPreferences: {
            ...state.alertPreferences,
            pushAlerts: !state.alertPreferences.pushAlerts,
          },
        })),
      toggleEmailAlerts: () =>
        set((state) => ({
          alertPreferences: {
            ...state.alertPreferences,
            emailAlerts: !state.alertPreferences.emailAlerts,
          },
        })),
    }),
    { name: "buy-me-account-ui" }
  )
);
