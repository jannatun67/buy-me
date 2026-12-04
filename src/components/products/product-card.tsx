import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  id: number;
  name: string;
  price: string;
  store: string;
  stores: string;
  image: string;
};

export default function ProductCard({
  id,
  name,
  price,
  store,
  stores,
  image,
}: ProductCardProps) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition hover:shadow-md sm:p-4">
      <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl bg-gray-50 sm:h-40">
        <span className="absolute left-2 top-2 z-10 rounded-full bg-[#E5F9ED] px-2 py-1 text-[10px] font-semibold text-[#167344]">
          {store}
        </span>

        <Image
          src={image}
          alt={name}
          width={180}
          height={150}
          className="h-full w-full object-contain p-3"
        />
      </div>

      <h3 className="mt-3 line-clamp-1 text-sm font-semibold text-[#172033]">
        {name}
      </h3>

      <p className="mt-1 text-lg font-bold text-[#087443]">
        {price}
      </p>

      <p className="mt-1 text-xs text-gray-500">{stores}</p>

      <Link
        href={`/product/${id}`}
        className="mt-3 flex h-9 w-full items-center justify-center bg-[#5935D5] text-xs font-semibold text-white transition hover:bg-[#4826C0]"
      >
        Compare
      </Link>
    </article>
  );
}
