import { PriceCard } from "../components/PriceCard";
import { cache } from "react";

const getToken = cache(async (): Promise<string> => {
  const res = await fetch(`${process.env.API_BASE_URL}/auth/login`, {
    method: "POST",
    body: JSON.stringify({
      telephone: process.env.API_PHONE,
      password: process.env.API_PASSWORD,
    }),
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.API_KEY!!,
    },
    next: { revalidate: 3600 },
  });

  const json = await res.json();
  return json.data.token;
});

async function getPrices(token: string) {
  const res = await fetch(
    `${process.env.API_BASE_URL}/market/get_favourite_prices`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "x-api-key": process.env.API_KEY!!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
      cache: "no-store",
    }
  );
  const json = await res.json();
  return json.data;
}

export default async function DashboardPage() {
  const token = await getToken();
  const prices = await getPrices(token);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-medium mb-6">Market Prices</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {prices.map((item: any) => (
          <PriceCard key={item.price_id} item={item} />
        ))}
      </div>
    </main>
  );
}
