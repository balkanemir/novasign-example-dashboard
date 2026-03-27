import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-row items-center justify-center h-screen">
      <div className="flex-1 bg-green-400 h-full flex items-center rounded-r-3xl ">
        <div className="h-1/2 w-full flex flex-col flex-1 items-center space-y-10">
          <div className="mx-4 space-y-4 px-12 flex flex-col items-center">
            <img
              className="-ml-4"
              src="/images/logo-only-black-transparent.png"
              width="100"
              height="100"
            />
            <div className="text-6xl font-bold text-center">Mila Agro</div>
            <div className="text-xl font-bold text-center">
              Follow Turkey's Wholesale Market Prices.
            </div>
          </div>

          <div className="w-full flex justify-center items-center px-12 h-20">
            <Link
              href="/dashboard"
              className=" py-2 text-white text-center w-44 h-12 rounded-3xl bg-green-600 flex items-center justify-center hover:bg-green-700 transition-colors"
            >
              Explore Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
