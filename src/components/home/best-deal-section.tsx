import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function BestDealSection() {
  return (
    <Link
      href="/product/ipad-air-m2"
      className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3 transition hover:shadow-md sm:gap-5 sm:p-5"
    >
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-50 sm:h-20 sm:w-24">
        <Image
          src="/images/ipad.png"
          alt="iPad Air M2"
          width={100}
          height={80}
          className="h-full w-full object-contain p-2"
        />
      </div>

      <div className="min-w-0 flex-1">
        <span className="inline-block rounded-full bg-[#E5F9ED] px-2 py-1 text-[10px] font-semibold text-[#167344]">
          Save ৳5,500
        </span>

        <h3 className="mt-1 text-sm font-semibold text-[#172033]">
          iPad Air M2 11-inch
        </h3>

        <p className="text-lg font-bold text-[#087443]">
          ৳74,500
        </p>
      </div>

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F0FF] text-[#5935D5]">
        <ChevronRight size={22} />
      </div>
    </Link>
  );
}
