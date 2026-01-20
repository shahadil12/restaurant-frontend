"use client";

import Link from "next/link";
import {
  useGetOrdersQuery,
  useCancelOrderMutation,
} from "@/src/api/orderApi";
import { hasFeature } from "@/src/lib/feature";

export default function OrdersPage() {
  /* 🔐 Permission */
  if (!hasFeature("VIEW_RESTAURANT")) {
    return (
      <div className="mt-24 flex justify-center">
        <div className="max-w-sm text-center">
          <p className="text-base font-medium text-zinc-900">
            Access denied
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            You don’t have permission to view orders.
          </p>
        </div>
      </div>
    );
  }

  const {
    data,
    isLoading,
    isError,
  } = useGetOrdersQuery({limit:20,offset:1});

  const [cancelOrder, { isLoading: cancelling }] =
    useCancelOrderMutation();

  const orders = data?.list ?? [];

  /* Loading */
  if (isLoading) {
    return (
      <div className="p-12 text-sm text-zinc-500">
        Loading orders…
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
            Failed to load orders
          </p>

          <p className="mt-2 text-sm text-zinc-500">
            Please refresh the page or try again later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Header */}
        {orders.length > 0 && (
          <>
            <h1 className="text-4xl font-medium tracking-tight text-zinc-900">
              Orders
            </h1>
            <p className="mt-3 text-base text-zinc-500">
              A record of your recent orders
            </p>
          </>
        )}

        {/* Orders list */}
        <div className="mt-12 space-y-6">
          {orders.map((order) => (
            <Link
              key={order.uuid}
              href={`/orders/${order.uuid}`}
              className="group block"
            >
              <div
                className="
                  relative
                  rounded-xl
                  border
                  border-zinc-200
                  bg-white
                  p-6
                  transition
                  hover:-translate-y-0.5
                  hover:border-zinc-300
                  hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)]
                "
              >
                {/* Status */}
                <span
                  className={`
                    absolute right-6 top-6
                    text-xs uppercase tracking-wider
                    ${
                      order.status === "CANCELLED"
                        ? "text-zinc-400"
                        : "text-zinc-900"
                    }
                  `}
                >
                  {order.status}
                </span>

                {/* Title */}
                <h2 className="text-lg font-medium text-zinc-900">
                  Order #{order.uuid.slice(0, 8)}
                </h2>

                {/* Items preview */}
                <p className="mt-1 text-sm text-zinc-500">
                  {order.items[0]?.menuItem.itemName}
                  {order.items.length > 1 &&
                    ` + ${order.items.length - 1} more`}
                </p>

                {/* Amount */}
                <p className="mt-4 text-base font-medium text-zinc-900">
                  ₹{order.totalAmount}
                </p>

                {/* Cancel */}
                {order.status === "CREATED" &&
                  hasFeature("CANCEL_ORDER") && (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        if (!cancelling) {
                          cancelOrder({ uuid: order.uuid });
                        }
                      }}
                      disabled={cancelling}
                      className="
                        mt-4
                        text-sm
                        text-zinc-500
                        underline
                        underline-offset-4
                        hover:text-zinc-900
                        disabled:opacity-50
                      "
                    >
                      Cancel order
                    </button>
                  )}
              </div>
            </Link>
          ))}
        </div>

        {/* Empty state */}
        {orders.length === 0 && (
          <div className="mt-24 flex justify-center">
            <div className="max-w-sm text-center">
              <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 text-sm text-zinc-400">
                Orders
              </div>

              <p className="text-base font-medium text-zinc-900">
                No orders yet
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                Your past orders will appear here once you place one.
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
                Order food
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
