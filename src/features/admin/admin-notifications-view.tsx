"use client";

import { useState, type FormEvent } from "react";
import { AdminLayout } from "./admin-layout";

type DispatchRecord = {
  id: number;
  title: string;
  details: string;
};

const initialDispatches: DispatchRecord[] = [
  {
    id: 1,
    title: "Target Price Hit: MacBook Air M3",
    details: "Triggered automatically by Star Tech feed · 312 users notified",
  },
  {
    id: 2,
    title: "Flash Deal Digest: Weekend Tech Drops",
    details: "Push + Email · 18,400 users · 24.6% open rate",
  },
];

const initialTitle =
  "iPhone 15 Pro Max dropped to ৳1,48,500 on Pickaboo";
const initialMessage =
  "Save ৳6,400 compared to last week with free Dhaka delivery. Compare offers on BUY ME.";

function NotificationsHeader({ dispatchedCount }: { dispatchedCount: number }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
      <h1 className="text-lg leading-6 font-semibold text-[#172033]">
        Notifications Management
      </h1>
      <span className="shrink-0 whitespace-nowrap rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold tabular-nums text-[#14532D]">
        {dispatchedCount.toLocaleString("en-US")} Dispatched Today
      </span>
    </header>
  );
}

export function AdminNotificationsView() {
  const [audience, setAudience] = useState("All Price Tracker Subscribers");
  const [title, setTitle] = useState(initialTitle);
  const [message, setMessage] = useState(initialMessage);
  const [dispatches, setDispatches] = useState(initialDispatches);
  const [dispatchedCount, setDispatchedCount] = useState(1420);
  const [feedback, setFeedback] = useState("");

  const dispatchNotification = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedMessage = message.trim();
    if (!trimmedTitle || !trimmedMessage) {
      setFeedback("Enter both an alert title and message before dispatching.");
      return;
    }

    setDispatches((current) => [
      {
        id: Date.now(),
        title: trimmedTitle,
        details: `Manual dispatch to ${audience} · Sent just now`,
      },
      ...current,
    ]);
    setDispatchedCount((count) => count + 1);
    setTitle("");
    setMessage("");
    setFeedback("Notification dispatched successfully.");
  };

  return (
    <AdminLayout
      activeSection="notifications"
      headerTitle="Notifications Management"
      desktopHeader={
        <NotificationsHeader dispatchedCount={dispatchedCount} />
      }
    >
      <main className="grid flex-1 grid-cols-1 gap-6 p-4 pb-24 sm:p-6 md:pb-6 lg:grid-cols-12">
        <section className="lg:col-span-5">
          <form
            onSubmit={dispatchNotification}
            className="flex flex-col gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5"
          >
            <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
              Send Deal / Price Drop Alert
            </h2>
            <div>
              <label
                htmlFor="notification-audience"
                className="mb-1.5 block text-xs leading-4 font-semibold text-[#172033]"
              >
                Audience
              </label>
              <select
                id="notification-audience"
                value={audience}
                onChange={(event) => {
                  setAudience(event.target.value);
                  setFeedback("");
                }}
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-5 text-[#172033] focus:ring-2 focus:ring-[#532CD8] focus:outline-none"
              >
                <option>All Price Tracker Subscribers</option>
                <option>Apple iPhone Watchers</option>
                <option>Laptop Deal Subscribers</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="notification-title"
                className="mb-1.5 block text-xs leading-4 font-semibold text-[#172033]"
              >
                Alert Title
              </label>
              <input
                id="notification-title"
                type="text"
                required
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  setFeedback("");
                }}
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-5 text-[#172033] focus:ring-2 focus:ring-[#532CD8] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="notification-message"
                className="mb-1.5 block text-xs leading-4 font-semibold text-[#172033]"
              >
                Message Body
              </label>
              <textarea
                id="notification-message"
                rows={3}
                required
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  setFeedback("");
                }}
                className="w-full resize-y rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-5 text-[#172033] focus:ring-2 focus:ring-[#532CD8] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#532CD8] px-4 py-2.5 text-xs leading-4 font-semibold text-white transition-colors hover:bg-[#6C4CF1] focus-visible:ring-2 focus-visible:ring-[#532CD8] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Dispatch Notification
            </button>
            {feedback && (
              <p
                role="status"
                className={`text-xs leading-4 ${
                  feedback.startsWith("Notification")
                    ? "text-[#14532D]"
                    : "text-[#991B1B]"
                }`}
              >
                {feedback}
              </p>
            )}
          </form>
        </section>

        <section className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white lg:col-span-7">
          <div className="border-b border-[#E2E8F0] px-5 py-4">
            <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
              Recent Automated &amp; Manual Dispatches
            </h2>
          </div>
          <div className="divide-y divide-[#E2E8F0]">
            {dispatches.map((dispatch) => (
              <article
                key={dispatch.id}
                className="flex items-start justify-between gap-3 p-4"
              >
                <div className="min-w-0">
                  <p className="text-sm leading-5 font-semibold text-[#172033]">
                    {dispatch.title}
                  </p>
                  <p className="text-xs leading-4 text-[#475569]">
                    {dispatch.details}
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold text-[#14532D]">
                  Delivered
                </span>
              </article>
            ))}
          </div>
        </section>
      </main>
    </AdminLayout>
  );
}
