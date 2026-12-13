import type { AdminSectionContent } from "./admin-navigation";

export function AdminSectionView({
  title,
  content,
}: {
  title: string;
  content: AdminSectionContent;
}) {
  return (
    <main className="flex-1 space-y-6 p-4 pb-24 md:p-6 md:pb-6">
      <div>
        <h2 className="text-2xl leading-8 font-bold tracking-tight text-[#172033]">
          {title}
        </h2>
        <p className="mt-1 text-sm leading-5 text-[#475569]">
          {content.description}
        </p>
      </div>

      <section
        aria-label={`${title} summary`}
        className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-4"
      >
        {content.stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-xl border border-[#E2E8F0] bg-white p-4"
          >
            <p className="text-xs leading-4 font-medium text-[#475569]">
              {stat.label}
            </p>
            <p className="mt-1 text-2xl leading-8 font-semibold text-[#172033] tabular-nums">
              {stat.value}
            </p>
          </article>
        ))}
      </section>

      <section className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
        <div className="border-b border-[#E2E8F0] px-4 py-4 md:px-5">
          <h3 className="text-base leading-[22px] font-semibold text-[#172033]">
            {title} overview
          </h3>
          <p className="mt-1 text-xs leading-4 text-[#475569]">
            Sample dashboard data
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead className="bg-[#F8FAFC]">
              <tr>
                {content.columns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="border-b border-[#E2E8F0] px-4 py-3 text-xs leading-4 font-semibold text-[#475569]"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {content.rows.map((row) => (
                <tr key={row.join("-")}>
                  {row.map((cell, index) => (
                    <td
                      key={`${index}-${cell}`}
                      className={`px-4 py-3 text-sm leading-5 ${
                        index === 0
                          ? "font-medium text-[#172033]"
                          : "text-[#475569]"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
