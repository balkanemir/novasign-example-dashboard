"use client";

import { useEffect, useRef, useState } from "react";
import * as echarts from "echarts";

type HksPrice = {
  method: string;
  average_price: number;
  average_old_price: number;
  average_diff_percentage: number;
  volume: string;
};

export function PriceChart({ hksPrices }: { hksPrices: HksPrice[] }) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selected = hksPrices[selectedIndex];

  useEffect(() => {
    if (!chartRef.current) return;
    chartInstance.current = echarts.init(chartRef.current);
    return () => chartInstance.current?.dispose();
  }, []);

  useEffect(() => {
    if (!chartInstance.current || !selected) return;

    chartInstance.current.setOption({
      animation: true,
      tooltip: {
        trigger: "axis",
        formatter: (params: any) => {
          return params
            .map((p: any) => `${p.seriesName}: ₺${p.value}`)
            .join("<br/>");
        },
      },

      xAxis: {
        type: "category",
        data: ["Previous", "Current"],
        axisLine: { lineStyle: { color: "#e5e7eb" } },
        axisLabel: { color: "#6b7280" },
      },
      yAxis: {
        type: "value",
        axisLabel: {
          color: "#6b7280",
          formatter: "₺{value}",
        },
        splitLine: { lineStyle: { color: "#f3f4f6" } },
      },
      series: [
        {
          name: "Previous Price",
          type: "line",
          data: [selected.average_old_price, selected.average_old_price],
          smooth: false,
          lineStyle: { width: 1.5, type: "dashed", color: "#9ca3af" },
          itemStyle: { color: "#9ca3af" },
          symbol: "circle",
          symbolSize: 6,
        },
        {
          name: "Current Price",
          type: "line",
          data: [selected.average_old_price, selected.average_price],
          smooth: true,
          symbol: "circle",
          symbolSize: 8,
          lineStyle: { width: 2.5 },
          itemStyle: {
            color:
              selected.average_diff_percentage >= 0 ? "#ef4444" : "#22c55e",
          },
          areaStyle: {
            opacity: 0.1,
            color:
              selected.average_diff_percentage >= 0 ? "#ef4444" : "#22c55e",
          },
        },
      ],
      legend: {
        data: ["Previous Price", "Current Price"],
        bottom: 0,
      },
    });
  }, [selected]);

  if (!hksPrices.length) return null;

  return (
    <div className="mt-4">
      <div className="mb-3">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Method</span>
          <span className="font-medium text-gray-700">{selected.method}</span>
        </div>
        <input
          type="range"
          min={0}
          max={hksPrices.length - 1}
          value={selectedIndex}
          onChange={(e) => setSelectedIndex(Number(e.target.value))}
          className="w-full accent-green-500"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          {hksPrices.map((h, i) => (
            <span
              key={i}
              className={
                selectedIndex === i ? "text-green-600 font-medium" : ""
              }
            >
              {h.method.split("(")[0]}
            </span>
          ))}
        </div>
      </div>

      <div ref={chartRef} style={{ width: "100%", height: "200px" }} />

      <p className="text-xs text-gray-400 text-center mt-1">
        Volume: {selected.volume}
      </p>
    </div>
  );
}
