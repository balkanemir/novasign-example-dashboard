import { PriceChart } from "./LineChart";

type HksPrice = {
  method: string;
  average_price: number;
  average_old_price: number;
  average_diff_percentage: number;
  volume: string;
};

type PriceItem = {
  product_name: string;
  city_name: string;
  average: number;
  average_diff_actual: number;
  average_diff_percentage: number;
  min_price: number;
  max_price: number;
  unit: string;
  date: string;
  hks_prices: HksPrice[];
};

export function PriceCard({ item }: { item: PriceItem }) {
  const isUp = item.average_diff_actual > 0;
  const isDown = item.average_diff_actual < 0;

  return (
    <div className="rounded-3xl bg-gray-100 p-5 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h2 className="font-medium text-gray-900">{item.product_name}</h2>
          <p className="text-sm text-gray-500">{item.city_name}</p>
        </div>
        <span className="text-xs text-gray-400">
          {new Date(item.date).toLocaleDateString("tr-TR")}
        </span>
      </div>

      <div className="flex items-end gap-2 mb-3">
        <span className="text-3xl font-medium text-gray-900">
          ₺{item.average}
        </span>
        <span className="text-sm text-gray-500 mb-1">/ {item.unit}</span>
      </div>

      <div
        className={`inline-flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full mb-3 ${
          isUp
            ? "bg-red-50 text-red-600"
            : isDown
            ? "bg-green-50 text-green-600"
            : "bg-gray-100 text-gray-500"
        }`}
      >
        {isUp ? "↑" : isDown ? "↓" : "→"}
        {Math.abs(item.average_diff_actual)} ₺ (
        {Math.abs(item.average_diff_percentage).toFixed(1)}%)
      </div>

      <div className="flex gap-4 text-sm text-gray-500 mb-2">
        <span>
          Min: <span className="text-gray-700">₺{item.min_price}</span>
        </span>
        <span>
          Max: <span className="text-gray-700">₺{item.max_price}</span>
        </span>
      </div>

      <PriceChart hksPrices={item.hks_prices} />
    </div>
  );
}
