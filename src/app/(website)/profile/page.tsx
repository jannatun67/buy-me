import { AccountView } from "@/features/auth/account-view";
import { DesktopAccountView } from "@/features/auth/desktop-account-view";

export default function ProfilePage() {
  return (
    <>
      <div className="md:hidden">
        <AccountView />
      </div>
      <DesktopAccountView />
    </>
  );
}
