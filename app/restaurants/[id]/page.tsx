"use client";

import MenuItem from "@/src/components/MenuItem";
import { useGetRestaurantByUuidQuery } from "@/src/api/restaurants.api";
import { useGetActiveCartQuery } from "@/src/api/cartApi";
import { hasFeature } from "@/src/lib/feature";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function RestaurantMenuPage() {
  const { id } = useParams<{ id: string }>();

  /* 🔐 Permission: view restaurant */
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
            You don’t have permission to view this restaurant.
          </p>

          <Link
            href="/restaurants"
            className="mt-6 inline-block text-sm text-zinc-500 hover:text-zinc-900"
          >
            ← Back to restaurants
          </Link>
        </div>
      </div>
    );
  }

  const {
    data,
    isLoading,
    isError,
  } = useGetRestaurantByUuidQuery(id);

  const { data: cart } = useGetActiveCartQuery(undefined, {
    skip: !hasFeature("CREATE_ORDER"),
  });

  const cartItems = cart?.items ?? [];

  /* Loading */
  if (isLoading) {
    return (
      <div className="p-6 text-sm text-zinc-500">
        Loading menu…
      </div>
    );
  }

  /* Error */
  if (isError || !data) {
    return (
      <div className="mt-24 flex justify-center">
        <div className="max-w-sm text-center">
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-red-200 text-sm text-red-400">
            Error
          </div>

          <p className="text-base font-medium text-zinc-900">
            Restaurant not found
          </p>

          <p className="mt-2 text-sm text-zinc-500">
            The restaurant may have been removed or is unavailable.
          </p>

          <Link
            href="/restaurants"
            className="mt-6 inline-block text-sm text-zinc-500 hover:text-zinc-900"
          >
            ← Back to restaurants
          </Link>
        </div>
      </div>
    );
  }

  const menuItems = data.menus.flatMap(
    (menu) => menu.menuItems
  );

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-10">
        {/* Back */}
        <Link
          href="/restaurants"
          className="mb-6 inline-block text-sm text-zinc-500 hover:text-zinc-900"
        >
          ← Back to Restaurants
        </Link>

        {/* Header */}
        <h1 className="text-3xl font-medium tracking-tight text-zinc-900">
          {data.name}
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          Order your favourites, freshly prepared.
        </p>

        {/* Menu */}
        <div className="mt-8 space-y-3">
          {menuItems.length > 0 ? (
            menuItems.map((item) => (
              <MenuItem
                key={item.uuid}
                menuItemUuid={item.uuid}
                name={item.itemName}
                price={
                  item.offerPrice > 0
                    ? item.offerPrice
                    : item.price
                }
                image={item.thumbnail}
                disabled={
                  !item.isAvailable ||
                  !hasFeature("CREATE_ORDER")
                }
              />
            ))
          ) : (
            <div className="mt-24 flex justify-center">
              <div className="max-w-sm text-center">
                <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 text-sm text-zinc-400">
                  Menu
                </div>

                <p className="text-base font-medium text-zinc-900">
                  No items available
                </p>

                <p className="mt-2 text-sm text-zinc-500">
                  This restaurant hasn’t added items yet.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Cart Bar (only if allowed) */}
      {hasFeature("CREATE_ORDER") && cartItems.length > 0 && (
        <div className="fixed bottom-6 left-1/2 z-50 w-[90%] max-w-md -translate-x-1/2 rounded-xl bg-zinc-900 p-4 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm">
              {cartItems.length} item(s) added
            </span>

            <Link
              href="/cart"
              className="rounded-md bg-white px-4 py-2 text-sm font-medium text-zinc-900"
            >
              Go to Cart
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
