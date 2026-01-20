"use client";

import { RestaurantsHeader } from "@/src/components/RestaurantHeader";
import { useGetRestaurantsQuery } from "@/src/api/restaurants.api";
import { hasFeature } from "@/src/lib/feature";
import Link from "next/link";

export default function RestaurantsPage() {
  if (!hasFeature("VIEW_RESTAURANT")) {
    return (
      <div className="mt-24 flex justify-center">
        <div className="max-w-sm text-center">
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 text-sm text-zinc-400">
            Access
          </div>

          <p className="text-base font-medium text-zinc-900">
            Access denied
          </p>

          <p className="mt-2 text-sm text-zinc-500">
            You don’t have permission to view restaurants.
          </p>
        </div>
      </div>
    );
  }

  const { data, isLoading, isError } = useGetRestaurantsQuery({
    limit: 20,
  });

  /* Loading */
  if (isLoading) {
    return (
      <p className="p-6 text-sm text-zinc-500">
        Loading restaurants…
      </p>
    );
  }

  /* Error */
  if (isError) {
    return (
      <div className="mt-24 flex justify-center">
        <div className="max-w-sm text-center">
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-red-200 text-sm text-red-400">
            Error
          </div>

          <p className="text-base font-medium text-zinc-900">
            Failed to load restaurants
          </p>

          <p className="mt-2 text-sm text-zinc-500">
            Please refresh the page or try again later.
          </p>
        </div>
      </div>
    );
  }

  /* Empty */
  if (!data || data.list.length === 0) {
    return (
      <div className="mt-24 flex justify-center">
        <div className="max-w-sm text-center">
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 text-sm text-zinc-400">
            Restaurants
          </div>

          <p className="text-base font-medium text-zinc-900">
            No restaurants available
          </p>

          <p className="mt-2 text-sm text-zinc-500">
            Please check back later.
          </p>
        </div>
      </div>
    );
  }

  /* Success */
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <RestaurantsHeader />

      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.list.map((restaurant) => (
              <Link
                key={restaurant.uuid}
                href={`/restaurants/${restaurant.uuid}`}
                className="group block"
              >
                <div
                  className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-zinc-200
                    bg-white
                    transition
                    duration-300
                    ease-out
                    hover:-translate-y-1
                    hover:border-transparent
                    hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]
                  "
                >
                  {/* Thumbnail */}
                  <div className="aspect-[16/9] overflow-hidden bg-zinc-100">
                    {restaurant.thumbnail ? (
                      <img
                        src={restaurant.thumbnail}
                        alt={restaurant.name}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm text-zinc-400">
                        No image
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h2 className="text-lg font-medium text-zinc-900">
                      {restaurant.name}
                    </h2>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
