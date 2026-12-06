"use client";

import { PriceHistoryPoint } from "@/types/product.types";

interface PriceHistoryChartProps {
  rangeLabel: string;
  data: PriceHistoryPoint[];
}

export function PriceHistoryChart({
  rangeLabel,
  data,
}: PriceHistoryChartProps) {
  const width = 300;
  const height = 110;
  const paddingX = 16;
  const paddingY = 20;

  const prices = data.map((d) => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceSpan = maxPrice - minPrice || 1;

  const points = data.map((point, idx) => {
    const x =
      paddingX + (idx / Math.max(data.length - 1, 1)) * (width - paddingX * 2);
    const y =
      height -
      paddingY -
      ((point.price - minPrice) / priceSpan) * (height - paddingY * 2);
    return { x, y };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const lastPoint = points[points.length - 1];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900">
          90-Day Price History
        </h3>
        <span className="font-mono text-xs font-medium text-slate-500">
          {rangeLabel}
        </span>
      </div>

      <div className="mt-4">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-28 w-full overflow-visible"
        >
          {/* Dashed Horizontal Reference Lines */}
          <line
            x1={paddingX}
            y1={paddingY}
            x2={width - paddingX}
            y2={paddingY}
            stroke="#E2E8F0"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <line
            x1={paddingX}
            y1={height - paddingY - 14}
            x2={width - paddingX}
            y2={height - paddingY - 14}
            stroke="#E2E8F0"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Trend Line */}
          <polyline
            fill="none"
            stroke="#6D28D9"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylinePoints}
          />

          {/* Current Lowest Price Green Dot */}
          {lastPoint && (
            <circle
              cx={lastPoint.x}
              cy={lastPoint.y}
              r="4.5"
              fill="#16A34A"
            />
          )}
        </svg>
      </div>
    </div>
  );
}
