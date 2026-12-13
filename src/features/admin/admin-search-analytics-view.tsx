import { AdminLayout } from "./admin-layout";

const metrics = [
  { label: "Text Searches", value: "1,52,180", tone: "text-[#172033]" },
  { label: "Image Searches (AI)", value: "42,340", tone: "text-[#532CD8]" },
  { label: "Store Click-Through", value: "31.8%", tone: "text-[#006027]" },
  { label: "Zero-Result Rate", value: "2.4%", tone: "text-[#172033]" },
];

const topKeywords = [
  { keyword: "iPhone 15 Pro Max", volume: "28,410", ctr: "38.4%" },
  { keyword: "MacBook Air M3", volume: "19,220", ctr: "34.1%" },
  { keyword: "Sony WH-1000XM5", volume: "14,680", ctr: "29.7%" },
];

const unmatchedQueries = [
  { query: "Nothing Phone (2a) Plus", misses: "412 misses" },
  { query: "Keychron K2 Pro Wireless", misses: "289 misses" },
];

function SearchAnalyticsHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
      <h1 className="text-lg leading-6 font-semibold text-[#172033]">
        Search Analytics
      </h1>
      <span className="whitespace-nowrap rounded-full bg-[#F4F1FF] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold tabular-nums text-[#3B1FA8]">
        1,94,520 Searches (7d)
      </span>
    </header>
  );
}

export function AdminSearchAnalyticsView() {
  return (
    <AdminLayout
      activeSection="search-analytics"
      headerTitle="Search Analytics"
      desktopHeader={<SearchAnalyticsHeader />}
    >
      <main className="flex-1 space-y-6 p-4 sm:p-6">
        <section
          aria-label="Search analytics metrics"
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="rounded-xl border border-[#E2E8F0] bg-white p-4"
            >
              <span className="text-[11px] leading-[14px] font-semibold text-[#475569]">
                {metric.label}
              </span>
              <p className={`mt-1 text-2xl leading-8 font-semibold tabular-nums ${metric.tone}`}>
                {metric.value}
              </p>
            </article>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white lg:col-span-7">
            <div className="border-b border-[#E2E8F0] px-5 py-4">
              <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
                Top Search Keywords (Bangladesh)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse text-left">
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <tr>
                    {["Keyword", "Volume", "CTR to Store"].map((heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="px-4 py-3 text-xs leading-4 font-semibold text-[#475569]"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {topKeywords.map((item) => (
                    <tr key={item.keyword}>
                      <td className="px-4 py-3 text-sm leading-5 font-semibold text-[#172033]">
                        {item.keyword}
                      </td>
                      <td className="px-4 py-3 text-sm leading-5 tabular-nums text-[#172033]">
                        {item.volume}
                      </td>
                      <td className="px-4 py-3 text-sm leading-5 font-semibold tabular-nums text-[#006027]">
                        {item.ctr}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-white p-5 lg:col-span-5">
            <div>
              <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
                Zero-Result / Unmatched Queries
              </h2>
              <p className="mt-1 text-xs leading-4 text-[#475569]">
                Add these products to catalog to capture missed demand.
              </p>
            </div>
            {unmatchedQueries.map((item) => (
              <div
                key={item.query}
                className="flex items-center justify-between gap-3 rounded-lg bg-[#F8FAFC] p-3"
              >
                <span className="text-sm leading-5 text-[#172033]">
                  {item.query}
                </span>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold tabular-nums text-[#78350F]">
                  {item.misses}
                </span>
              </div>
            ))}
          </article>
        </section>
      </main>
    </AdminLayout>
  );
}
