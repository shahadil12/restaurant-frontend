"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  useCancelOrderMutation,
  useGetOrderByUuidQuery,
} from "@/src/api/orderApi";
import { hasFeature } from "@/src/lib/feature";

export default function OrderDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  /* 🔐 Permission to view */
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
    data: order,
    isLoading,
    isError,
  } = useGetOrderByUuidQuery(id);

  const [cancelOrder, { isLoading: cancelling }] =
    useCancelOrderMutation();

  /* Loading */
  if (isLoading) {
    return (
      <div className="mt-24 text-center text-sm text-zinc-500">
        Loading order…
      </div>
    );
  }

  /* Error / Not found */
  if (isError || !order) {
    return (
      <div className="mt-24 flex justify-center">
        <div className="max-w-sm text-center">
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 text-sm text-zinc-400">
            Order
          </div>

          <p className="text-base font-medium text-zinc-900">
            Order not found
          </p>

          <p className="mt-2 text-sm text-zinc-500">
            The order may have been removed or never existed.
          </p>

          <Link
            href="/orders"
            className="mt-6 inline-block text-sm text-zinc-500 hover:text-zinc-900"
          >
            ← Back to orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-10">
        {/* Back */}
        <Link
          href="/orders"
          className="text-sm text-zinc-500 hover:text-zinc-900"
        >
          ← Back to Orders
        </Link>

        {/* Header */}
        <div className="mt-6 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-medium tracking-tight text-zinc-900">
              Order #{order.uuid.slice(0, 8)}
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              {order.items.length} item(s)
            </p>
          </div>

          <span
            className={`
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
        </div>

        {/* Items */}
        <div className="mt-10 border-t border-zinc-200 pt-6">
          <h2 className="text-lg font-medium text-zinc-900">
            Items
          </h2>

          <div className="mt-4 divide-y divide-zinc-200">
            {order.items.map((item) => (
              <div
                key={item.uuid}
                className="flex justify-between py-3 text-sm"
              >
                <span className="text-zinc-700">
                  {item.menuItem.itemName} × {item.quantity}
                </span>

                <span className="font-medium text-zinc-900">
                  ₹{item.priceSnapshot * item.quantity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Total */}
        <div className="mt-6 flex justify-between border-t border-zinc-200 pt-4 text-base font-medium text-zinc-900">
          <span>Total</span>
          <span>₹{order.totalAmount}</span>
        </div>

        {/* Cancel action */}
        {order.status === "CREATED" &&
          hasFeature("CANCEL_ORDER") && (
            <button
              disabled={cancelling}
              onClick={async () => {
                try {
                  await cancelOrder({
                    uuid: order.uuid,
                  }).unwrap();

                  router.push("/orders");
                } catch {
                  // error UI already handled globally
                }
              }}
              className="
                mt-8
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
    </div>
  );
}
