"use client";

import { useState, type FormEvent } from "react";
import {
  Plus,
  X,
} from "lucide-react";
import { AdminLayout } from "./admin-layout";

type SourceStatus = "Healthy" | "Throttled" | "Error";
type SyncInterval = "Every 5 minutes" | "Every 15 minutes" | "Hourly";

type DataSource = {
  id: string;
  name: string;
  activity: string;
  status: SourceStatus;
  requests: number;
  rateLimit: string;
  quotaUsed: number;
  endpoint: string;
  secret: string;
  syncInterval: SyncInterval;
  showCard?: boolean;
};

const initialSources: DataSource[] = [
  {
    id: "daraz",
    name: "Daraz Partner Feed API",
    activity: "Last successful sync: 4m ago · No errors",
    status: "Healthy",
    requests: 18420,
    rateLimit: "120 req/min",
    quotaUsed: 38,
    endpoint: "https://api.daraz.com.bd/v2/catalog/offers",
    secret: "demo_daraz_secret_8a4f",
    syncInterval: "Every 5 minutes",
  },
  {
    id: "star-tech",
    name: "Star Tech Catalog XML Sync",
    activity: "Last sync: 18m ago · 429 Rate limit warning",
    status: "Throttled",
    requests: 9840,
    rateLimit: "60 req/min",
    quotaUsed: 82,
    endpoint: "https://www.startech.com.bd/api/catalog.xml",
    secret: "demo_startech_secret_2c91",
    syncInterval: "Every 15 minutes",
  },
  {
    id: "gadget-gear",
    name: "Gadget & Gear JSON Feed",
    activity: "Last error: HTTP 401 Unauthorized (2h ago)",
    status: "Error",
    requests: 412,
    rateLimit: "30 req/min",
    quotaUsed: 4,
    endpoint: "https://gadgetandgear.com/api/v1/feed",
    secret: "demo_gadgetgear_secret_71d2",
    syncInterval: "Hourly",
  },
  {
    id: "pickaboo",
    name: "Pickaboo Partner API",
    activity: "Last successful sync: 6m ago · No errors",
    status: "Healthy",
    requests: 13640,
    rateLimit: "90 req/min",
    quotaUsed: 45,
    endpoint: "https://partner-api.pickaboo.com/v1/offers",
    secret: "demo_pickaboo_secret_4b13",
    syncInterval: "Every 15 minutes",
    showCard: false,
  },
];

const statusStyles: Record<SourceStatus, string> = {
  Healthy: "bg-[#DCFCE7] text-[#14532D]",
  Throttled: "bg-[#FEF3C7] text-[#78350F]",
  Error: "bg-[#FEE2E2] text-[#991B1B]",
};

function DataSourceCard({ source }: { source: DataSource }) {
  const quotaColor =
    source.status === "Throttled"
      ? "text-[#78350F]"
      : source.status === "Healthy"
        ? "text-[#006027]"
        : "text-[#172033]";

  return (
    <article className="flex flex-col gap-3 rounded-lg border border-[#E2E8F0] bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
            {source.name}
          </h2>
          <p
            className={`mt-1 text-xs leading-4 ${
              source.status === "Error" ? "text-[#BA1A1A]" : "text-[#64748B]"
            }`}
          >
            {source.activity}
          </p>
        </div>
        <span
          className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold ${statusStyles[source.status]}`}
        >
          {source.status}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3 border-t border-[#E2E8F0] pt-2">
        <div className="min-w-0">
          <span className="block text-[11px] leading-[14px] font-semibold text-[#64748B]">
            Requests (24h)
          </span>
          <span className="text-sm leading-5 font-semibold text-[#172033] tabular-nums">
            {source.requests.toLocaleString("en-US")}
          </span>
        </div>
        <div className="min-w-0">
          <span className="block text-[11px] leading-[14px] font-semibold text-[#64748B]">
            Rate Limit
          </span>
          <span className="text-sm leading-5 font-semibold text-[#172033] tabular-nums">
            {source.rateLimit}
          </span>
        </div>
        <div className="min-w-0">
          <span className="block text-[11px] leading-[14px] font-semibold text-[#64748B]">
            Quota Used
          </span>
          <span
            className={`text-sm leading-5 font-semibold tabular-nums ${quotaColor}`}
          >
            {source.quotaUsed}%
          </span>
        </div>
      </div>
    </article>
  );
}

function NewDataSourceDialog({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (source: DataSource) => void;
}) {
  const [name, setName] = useState("");
  const [endpoint, setEndpoint] = useState("");
  const [secret, setSecret] = useState("");
  const [syncInterval, setSyncInterval] =
    useState<SyncInterval>("Every 5 minutes");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave({
      id: `source-${Date.now()}`,
      name,
      activity: "Not synced yet · Ready to connect",
      status: "Healthy",
      requests: 0,
      rateLimit: "60 req/min",
      quotaUsed: 0,
      endpoint,
      secret,
      syncInterval,
    });
  };

  return (
    <div
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4"
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-source-title"
        onSubmit={submit}
        className="w-full max-w-lg space-y-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2
            id="new-source-title"
            className="text-lg leading-6 font-semibold text-[#172033]"
          >
            New Data Source
          </h2>
          <button
            type="button"
            aria-label="Close new data source form"
            onClick={onClose}
            className="rounded-md p-1.5 text-[#64748B] hover:bg-[#F1F5F9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <label className="block space-y-1 text-xs font-medium text-[#475569]">
          Provider
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. New retailer feed"
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
          />
        </label>
        <label className="block space-y-1 text-xs font-medium text-[#475569]">
          Endpoint URL
          <input
            required
            type="url"
            value={endpoint}
            onChange={(event) => setEndpoint(event.target.value)}
            placeholder="https://api.example.com/offers"
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
          />
        </label>
        <label className="block space-y-1 text-xs font-medium text-[#475569]">
          API Secret Key
          <input
            required
            type="password"
            value={secret}
            onChange={(event) => setSecret(event.target.value)}
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
          />
        </label>
        <label className="block space-y-1 text-xs font-medium text-[#475569]">
          Sync Interval
          <select
            value={syncInterval}
            onChange={(event) =>
              setSyncInterval(event.target.value as SyncInterval)
            }
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
          >
            <option>Every 5 minutes</option>
            <option>Every 15 minutes</option>
            <option>Hourly</option>
          </select>
        </label>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm font-medium text-[#475569]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-[#532CD8] px-3 py-2 text-sm font-medium text-white"
          >
            Add Data Source
          </button>
        </div>
      </form>
    </div>
  );
}

export function AdminDataSourcesView() {
  const [sources, setSources] = useState(initialSources);
  const [selectedSourceId, setSelectedSourceId] = useState("daraz");
  const selectedSource =
    sources.find((source) => source.id === selectedSourceId) ?? sources[0];
  const [endpoint, setEndpoint] = useState(selectedSource.endpoint);
  const [secret, setSecret] = useState(selectedSource.secret);
  const [syncInterval, setSyncInterval] = useState<SyncInterval>(
    selectedSource.syncInterval,
  );
  const [newSourceOpen, setNewSourceOpen] = useState(false);
  const [testMessage, setTestMessage] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  const selectSource = (id: string) => {
    const source = sources.find((item) => item.id === id);
    if (!source) return;
    setSelectedSourceId(source.id);
    setEndpoint(source.endpoint);
    setSecret(source.secret);
    setSyncInterval(source.syncInterval);
    setTestMessage("");
    setSaveMessage("");
  };

  const saveConfiguration = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSources((current) =>
      current.map((source) =>
        source.id === selectedSource.id
          ? { ...source, endpoint, secret, syncInterval }
          : source,
      ),
    );
    setSaveMessage(`${selectedSource.name} configuration saved.`);
    setTestMessage("");
  };

  const testConnection = () => {
    setTestMessage(
      selectedSource.status === "Error"
        ? "Connection failed: provider returned HTTP 401."
        : "Connection test successful.",
    );
    setSaveMessage("");
  };

  const addSource = (source: DataSource) => {
    setSources((current) => [...current, source]);
    setSelectedSourceId(source.id);
    setEndpoint(source.endpoint);
    setSecret(source.secret);
    setSyncInterval(source.syncInterval);
    setNewSourceOpen(false);
    setTestMessage("");
    setSaveMessage(`${source.name} was added.`);
  };

  return (
    <AdminLayout
      activeSection="data-sources"
      headerTitle="API & Data Sources"
      desktopHeader={
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <h1 className="text-lg leading-6 font-semibold text-[#172033]">
              API &amp; Data Sources
            </h1>
            <span className="hidden whitespace-nowrap rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold text-[#14532D] tabular-nums sm:inline-flex">
              16 / 18 Healthy
            </span>
          </div>
          <button
            type="button"
            onClick={() => setNewSourceOpen(true)}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#532CD8] px-4 py-2 text-xs leading-4 font-semibold text-white transition-colors hover:bg-[#6C4CF1]"
          >
            <Plus className="h-4 w-4" />
            <span>New Data Source</span>
          </button>
        </header>
      }
    >
      <main className="grid flex-1 grid-cols-1 gap-6 p-4 pb-24 sm:p-6 md:pb-6 lg:grid-cols-12">
        <section
          aria-label="Connected data sources"
          className="flex flex-col gap-4 lg:col-span-7"
        >
          {sources
            .filter((source) => source.showCard !== false)
            .map((source) => (
              <DataSourceCard key={source.id} source={source} />
            ))}
        </section>

        <section className="lg:col-span-5">
          <form
            onSubmit={saveConfiguration}
            className="flex flex-col gap-4 rounded-lg border border-[#E2E8F0] bg-white p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
                API Configuration
              </h2>
              <span className="whitespace-nowrap font-mono text-[11px] leading-4 text-[#64748B]">
                TLS 1.3 Encrypted
              </span>
            </div>

            <label>
              <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                Provider
              </span>
              <select
                value={selectedSource.id}
                onChange={(event) => selectSource(event.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-5 text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
              >
                {sources.map((source) => (
                  <option value={source.id} key={source.id}>
                    {source.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                Endpoint URL
              </span>
              <input
                required
                type="url"
                value={endpoint}
                onChange={(event) => setEndpoint(event.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 font-mono text-[13px] leading-[18px] text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
              />
            </label>

            <label>
              <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                API Secret Key (Masked)
              </span>
              <input
                required
                type="password"
                value={secret}
                onChange={(event) => setSecret(event.target.value)}
                aria-describedby="key-hint"
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 font-mono text-[13px] leading-[18px] text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
              />
              <span
                id="key-hint"
                className="mt-1 block font-mono text-[11px] leading-4 text-[#64748B]"
              >
                Stored key: demo_••••••••••••{secret.slice(-4)}
              </span>
            </label>

            <label>
              <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                Sync Interval
              </span>
              <select
                value={syncInterval}
                onChange={(event) =>
                  setSyncInterval(event.target.value as SyncInterval)
                }
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-5 text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
              >
                <option>Every 5 minutes</option>
                <option>Every 15 minutes</option>
                <option>Hourly</option>
              </select>
            </label>

            {(testMessage || saveMessage) && (
              <p
                role="status"
                className={`text-xs leading-4 ${
                  testMessage.startsWith("Connection failed")
                    ? "text-[#991B1B]"
                    : "text-[#14532D]"
                }`}
              >
                {testMessage || saveMessage}
              </p>
            )}

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={testConnection}
                className="flex-1 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs leading-4 font-semibold text-[#172033] hover:bg-[#F1F5F9]"
              >
                Test Connection
              </button>
              <button
                type="submit"
                className="flex-1 rounded-lg bg-[#532CD8] px-4 py-2.5 text-xs leading-4 font-semibold text-white hover:bg-[#6C4CF1]"
              >
                Save Config
              </button>
            </div>
          </form>
        </section>
      </main>
      {newSourceOpen && (
        <NewDataSourceDialog
          onClose={() => setNewSourceOpen(false)}
          onSave={addSource}
        />
      )}
    </AdminLayout>
  );
}
