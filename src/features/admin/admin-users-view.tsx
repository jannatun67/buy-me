"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { AdminLayout } from "./admin-layout";

type UserStatus = "Active" | "Suspended";

type UserRecord = {
  id: string;
  name: string;
  email: string;
  initials: string;
  city: string;
  savedItems: number;
  activeAlerts: number;
  status: UserStatus;
};

const initialUsers: UserRecord[] = [
  {
    id: "tanvir-hasan",
    name: "Tanvir Hasan",
    email: "tanvir.hasan@example.com",
    initials: "TH",
    city: "Dhaka",
    savedItems: 14,
    activeAlerts: 5,
    status: "Active",
  },
  {
    id: "nusrat-sultana",
    name: "Nusrat Sultana",
    email: "nusrat.s@example.com",
    initials: "NS",
    city: "Chattogram",
    savedItems: 9,
    activeAlerts: 3,
    status: "Active",
  },
  {
    id: "ariful-karim",
    name: "Ariful Karim",
    email: "ariful.k@example.com",
    initials: "AK",
    city: "Sylhet",
    savedItems: 2,
    activeAlerts: 0,
    status: "Suspended",
  },
];

function UsersHeader({ search, onSearchChange }: {
  search: string;
  onSearchChange: (value: string) => void;
}) {
  return (
    <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4 py-3 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <h1 className="whitespace-nowrap text-lg leading-6 font-semibold text-[#172033]">
          User Management
        </h1>
        <span className="hidden whitespace-nowrap rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold tabular-nums text-[#475569] sm:inline-flex">
          42,310 Registered
        </span>
      </div>
      <label className="relative w-full max-w-64">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#475569]" />
        <input
          type="search"
          aria-label="Search users by name or email"
          placeholder="Search name or email..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-3 pl-9 text-xs leading-4 text-[#172033] placeholder:text-[#64748B] focus:ring-2 focus:ring-[#6C4CF1] focus:outline-none"
        />
      </label>
    </header>
  );
}

function UserDetailsDialog({
  user,
  onClose,
}: {
  user: UserRecord;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-details-title"
        className="w-full max-w-md rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-xl"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F1FF] text-sm font-semibold text-[#3B1FA8]">
              {user.initials}
            </span>
            <div className="min-w-0">
              <h2 id="user-details-title" className="text-base leading-6 font-semibold text-[#172033]">
                {user.name}
              </h2>
              <p className="break-all text-sm leading-5 text-[#475569]">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close user details"
            className="rounded-md p-1 text-[#64748B] hover:bg-[#F1F5F9]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <dl className="grid grid-cols-2 gap-4 border-t border-[#E2E8F0] pt-4 text-sm">
          <div>
            <dt className="text-[#64748B]">City</dt>
            <dd className="mt-1 font-medium text-[#172033]">{user.city}</dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Account status</dt>
            <dd className="mt-1 font-medium text-[#172033]">{user.status}</dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Saved items</dt>
            <dd className="mt-1 font-medium text-[#172033]">{user.savedItems}</dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Active price alerts</dt>
            <dd className="mt-1 font-medium text-[#172033]">{user.activeAlerts}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}

export function AdminUsersView() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [viewingUser, setViewingUser] = useState<UserRecord | null>(null);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return users;
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query),
    );
  }, [search, users]);

  const restoreUser = (id: string) => {
    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === id ? { ...user, status: "Active" } : user,
      ),
    );
  };

  return (
    <AdminLayout
      activeSection="users"
      headerTitle="User Management"
      desktopHeader={<UsersHeader search={search} onSearchChange={setSearch} />}
    >
      <main className="flex-1 p-4 sm:p-6">
        <section
          aria-label="Registered users"
          className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <tr>
                  {["User", "City", "Saved Items", "Price Alerts", "Status", "Actions"].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className={`px-4 py-3 text-xs leading-4 font-semibold text-[#475569] ${
                        heading === "Actions" ? "text-right" : ""
                      }`}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredUsers.map((user) => {
                  const suspended = user.status === "Suspended";
                  return (
                    <tr key={user.id}>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs leading-4 font-semibold ${
                            suspended
                              ? "bg-[#F1F5F9] text-[#475569]"
                              : "bg-[#F4F1FF] text-[#3B1FA8]"
                          }`}>
                            {user.initials}
                          </span>
                          <div>
                            <p className="text-sm leading-5 font-semibold text-[#172033]">{user.name}</p>
                            <p className="text-xs leading-4 text-[#475569]">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-sm leading-5 text-[#172033]">{user.city}</td>
                      <td className="px-4 py-3.5 text-sm leading-5 tabular-nums text-[#172033]">{user.savedItems}</td>
                      <td className="px-4 py-3.5 text-sm leading-5 tabular-nums text-[#172033]">
                        {user.activeAlerts} active
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold ${
                          suspended
                            ? "bg-[#FEE2E2] text-[#991B1B]"
                            : "bg-[#DCFCE7] text-[#14532D]"
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {suspended ? (
                          <button
                            type="button"
                            onClick={() => restoreUser(user.id)}
                            className="rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-[11px] leading-[14px] font-semibold text-[#172033] hover:bg-[#F1F5F9] focus-visible:ring-2 focus-visible:ring-[#6C4CF1] focus-visible:outline-none"
                          >
                            Restore
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setViewingUser(user)}
                            className="rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-[11px] leading-[14px] font-semibold text-[#172033] hover:bg-[#F1F5F9] focus-visible:ring-2 focus-visible:ring-[#6C4CF1] focus-visible:outline-none"
                          >
                            View
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-sm text-[#64748B]">
                      No users match “{search}”.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      {viewingUser && (
        <UserDetailsDialog
          user={viewingUser}
          onClose={() => setViewingUser(null)}
        />
      )}
    </AdminLayout>
  );
}
