"use client";

import {
  useGetActiveCartQuery,
  useRemoveCartItemMutation,
  useUpdateCartItemMutation,
} from "@/src/api/cartApi";
import { hasFeature } from "@/src/lib/feature";
import Link from "next/link";

export default function CartPage() {
  /* 🔐 Permission */
  if (!hasFeature("CREATE_ORDER")) {
    return (
      <div className="mt-24 flex justify-center">
        <div className="max-w-sm text-center">
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 text-sm text-zinc-400">
            Cart
          </div>

          <p className="text-base font-medium text-zinc-900">
            Access denied
          </p>

          <p className="mt-2 text-sm text-zinc-500">
            You don’t have permission to manage a cart.
          </p>
        </div>
      </div>
    );
  }

  const {
    data: cart,
    isLoading,
    isError,
  } = useGetActiveCartQuery();

  const [updateItem] = useUpdateCartItemMutation();
  const [removeItem] = useRemoveCartItemMutation();

  /* Loading */
  if (isLoading) {
    return (
      <div className="p-6 text-sm text-zinc-500">
        Loading cart…
      </div>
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
            Failed to load cart
          </p>

          <p className="mt-2 text-sm text-zinc-500">
            Please refresh the page or try again later.
          </p>
        </div>
      </div>
    );
  }

  const items = cart?.items ?? [];

  const total = items.reduce((sum, item) => {
    const price =
      item.menuItem.offerPrice > 0
        ? item.menuItem.offerPrice
        : item.menuItem.price;

    return sum + price * item.quantity;
  }, 0);

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-10">
        {/* Header */}
        {items.length > 0 && (
          <>
            <h1 className="text-3xl font-medium tracking-tight text-zinc-900">
              Your Cart
            </h1>
            <p className="mt-2 text-sm text-zinc-500">
              Review items before checkout
            </p>
          </>
        )}

        {/* Cart Items */}
        <div className="mt-8 divide-y divide-zinc-200">
          {items.map((item) => {
            const price =
              item.menuItem.offerPrice > 0
                ? item.menuItem.offerPrice
                : item.menuItem.price;

            return (
              <div
                key={item.uuid}
                className="flex items-center gap-4 py-6"
              >
                <div className="flex-1">
                  <h2 className="text-base font-medium text-zinc-900">
                    {item.menuItem.itemName}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-500">
                    ₹{price} × {item.quantity}
                  </p>
                </div>

                {/* Quantity Control */}
                <div className="flex items-center gap-3 rounded-md border border-zinc-300 px-3 py-1">
                  <button
                    onClick={() =>
                      updateItem({
                        cartItemUuid: item.uuid,
                        quantity: item.quantity - 1,
                      })
                    }
                    disabled={item.quantity <= 1}
                    className="text-lg leading-none disabled:opacity-40"
                  >
                    −
                  </button>

                  <span className="text-sm">{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateItem({
                        cartItemUuid: item.uuid,
                        quantity: item.quantity + 1,
                      })
                    }
                    className="text-lg leading-none"
                  >
                    +
                  </button>
                </div>

                {/* Item Total */}
                <div className="w-20 text-right font-medium text-zinc-900">
                  ₹{price * item.quantity}
                </div>

                {/* Remove */}
                <button
                  onClick={() =>
                    removeItem({ cartItemUuid: item.uuid })
                  }
                  className="ml-4 text-sm text-red-500 hover:text-red-600"
                >
                  Remove
                </button>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <div className="mt-10 border-t border-zinc-200 pt-6">
            <div className="flex items-center justify-between text-lg font-medium text-zinc-900">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <Link
              href="/checkout"
              className="
                mt-6
                block
                w-full
                rounded-lg
                bg-zinc-900
                py-3
                text-center
                text-sm
                font-medium
                text-white
                transition
                hover:bg-zinc-800
              "
            >
              Proceed to Checkout
            </Link>
          </div>
        )}

        {/* Empty */}
        {items.length === 0 && (
          <div className="mt-24 flex justify-center">
            <div className="max-w-sm text-center">
              <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 text-sm text-zinc-400">
                Cart
              </div>

              <p className="text-base font-medium text-zinc-900">
                No items in your cart
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                Add dishes from a restaurant to continue.
              </p>

              <Link
                href="/restaurants"
                className="
                  mt-6
                  inline-flex
                  items-center
                  justify-center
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
                Browse restaurants
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
