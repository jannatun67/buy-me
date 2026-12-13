"use client";

import { PriceHistoryPoint } from "@/types/product.types";

interface MiniPriceSparklineProps {
  data: PriceHistoryPoint[];
}

export function MiniPriceSparkline({ data }: MiniPriceSparklineProps) {
  if (!data || data.length === 0) {
    return null;
  }

  const width = 500;
  const height = 120;
  const paddingX = 10;
  const chartWidth = width - paddingX * 3;
  const mobileWidth = 320;
  const mobileChartWidth = mobileWidth - 20;

  const prices = data.map((d) => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const span = maxPrice - minPrice || 1;

  const points = data.map((point, index) => {
    const fraction = index / Math.max(data.length - 1, 1);
    const x =
      data.length === 1
        ? width / 2
        : paddingX + fraction * chartWidth;
    const mobileX =
      data.length === 1 ? mobileWidth / 2 : 10 + fraction * mobileChartWidth;
    const y = 30 + ((maxPrice - point.price) / span) * 62;
    const mobileY = 20 + ((maxPrice - point.price) / span) * 42;
    return { x, y, mobileX, mobileY };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const mobilePolylinePoints = points
    .map((p) => `${p.mobileX},${p.mobileY}`)
    .join(" ");
  const lastPoint = points[points.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-20 w-full md:h-28"
      role="img"
      aria-label="Product price history"
    >
      <g className="md:hidden" transform="scale(1.5625 1.5)">
        <line
          x1="0"
          y1="20"
          x2={mobileWidth}
          y2="20"
          stroke="#E2E8F0"
          strokeDasharray="4 4"
        />
        <line
          x1="0"
          y1="60"
          x2={mobileWidth}
          y2="60"
          stroke="#E2E8F0"
          strokeDasharray="4 4"
        />
        {points.length > 1 && (
          <polyline
          fill="none"
          stroke="#6C4CF1"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={mobilePolylinePoints}
          />
        )}
        {lastPoint && (
          <circle
          cx={lastPoint.mobileX}
          cy={lastPoint.mobileY}
          r="4"
          fill="#16A34A"
          />
        )}
      </g>

      <g className="hidden md:block">
        <line
          x1="0"
          y1="30"
          x2={width}
          y2="30"
          stroke="#E2E8F0"
          strokeDasharray="4 4"
        />
        <line
          x1="0"
          y1="80"
          x2={width}
          y2="80"
          stroke="#E2E8F0"
          strokeDasharray="4 4"
        />
        {points.length > 1 && (
          <polyline
          fill="none"
          stroke="#6C4CF1"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polylinePoints}
          />
        )}
        {lastPoint && (
          <circle
          cx={lastPoint.x}
          cy={lastPoint.y}
          r="5"
          fill="#16A34A"
          />
        )}
      </g>
    </svg>
  );
}
