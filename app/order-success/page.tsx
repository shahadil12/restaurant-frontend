import Link from "next/link";

export default function OrderSuccessPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
        {/* Icon */}
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-zinc-200">
          ✓
        </div>

        {/* Title */}
        <h1 className="text-3xl font-medium tracking-tight text-zinc-900">
          Order placed successfully
        </h1>

        {/* Description */}
        <p className="mt-3 max-w-md text-base leading-relaxed text-zinc-500">
          Your food is being prepared and will be delivered shortly.
          You can track the order or continue browsing restaurants.
        </p>

        {/* Actions */}
        <div className="mt-8 flex gap-4">
          <Link
            href="/orders"
            className="
              rounded-md
              border
              border-zinc-300
              px-5
              py-2
              text-sm
              text-zinc-700
              transition
              hover:border-zinc-900
              hover:text-zinc-900
            "
          >
            View Orders
          </Link>

          <Link
            href="/restaurants"
            className="
              rounded-md
              bg-zinc-900
              px-5
              py-2
              text-sm
              font-medium
              text-white
              transition
              hover:bg-zinc-800
            "
          >
            Order More
          </Link>
        </div>
      </div>
    </div>
  );
}
