"use client";

import { PriceHistoryPoint } from "@/types/product.types";

interface MiniPriceSparklineProps {
  data: PriceHistoryPoint[];
}

export function MiniPriceSparkline({ data }: MiniPriceSparklineProps) {
  const width = 300;
  const height = 64;
  const paddingX = 12;
  const paddingY = 12;

  const prices = data.map((d) => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const span = maxPrice - minPrice || 1;

  const points = data.map((point, index) => {
    const x =
      paddingX + (index / Math.max(data.length - 1, 1)) * (width - paddingX * 2);
    const y =
      height -
      paddingY -
      ((point.price - minPrice) / span) * (height - paddingY * 2);
    return { x, y };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const lastPoint = points[points.length - 1];

  return (
    <div className="my-3.5">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-16 w-full overflow-visible"
      >
        {/* Dashed Reference Grid Lines */}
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
          y1={height - paddingY}
          x2={width - paddingX}
          y2={height - paddingY}
          stroke="#E2E8F0"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Purple Trend Line */}
        <polyline
          fill="none"
          stroke="#6D28D9"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polylinePoints}
        />

        {/* End Status Green Dot */}
        {lastPoint && (
          <circle cx={lastPoint.x} cy={lastPoint.y} r="4.5" fill="#16A34A" />
        )}
      </svg>
    </div>
  );
}
