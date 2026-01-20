"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { hasFeature } from "@/src/lib/feature";

import { useGetActiveCartQuery } from "@/src/api/cartApi";
import { useCreateOrderMutation } from "@/src/api/orderApi";
import {
  useGetPaymentMethodsQuery,
  useUpdatePaymentMethodMutation,
} from "@/src/api/paymentApi";

import type { PaymentMethod } from "@/src/schemas/payment.schema";

/* ---------------- helpers ---------------- */

function renderPaymentDetails(details: PaymentMethod["details"]) {
  switch (details.type) {
    case "COD":
      return `${details.deliveryAddress.line1}, ${details.deliveryAddress.city}`;
    case "UPI":
      return details.upiId;
    case "CARD":
      return `**** **** **** ${details.last4}`;
    default:
      return "";
  }
}

function getEditableValue(details: PaymentMethod["details"]) {
  switch (details.type) {
    case "UPI":
      return details.upiId;
    case "COD":
      return details.deliveryAddress.line1;
    default:
      return "";
  }
}

/* ---------------- page ---------------- */

export default function CheckoutPage() {
  const router = useRouter();

  /* 🔐 permission */
  if (!hasFeature("PLACE_ORDER")) {
    return (
      <div className="mt-24 flex justify-center">
        <div className="max-w-sm text-center">
          <p className="text-base font-medium text-zinc-900">
            Access denied
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            You don’t have permission to place orders.
          </p>
        </div>
      </div>
    );
  }

  const {
    data: cart,
    isLoading: cartLoading,
    isError: cartError,
  } = useGetActiveCartQuery();

  const {
    data: paymentData,
    isLoading: paymentLoading,
    isError: paymentError,
  } = useGetPaymentMethodsQuery();

  const methods = paymentData?.list ?? [];

  const [updateMethod] = useUpdatePaymentMethodMutation();
  const [createOrder, { isLoading: placingOrder }] =
    useCreateOrderMutation();

  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [editingMethod, setEditingMethod] = useState<string | null>(null);
  const [editedValue, setEditedValue] = useState("");

  /* ---------------- states ---------------- */

  if (cartLoading || paymentLoading) {
    return (
      <div className="p-6 text-sm text-zinc-500">
        Loading checkout…
      </div>
    );
  }

  if (cartError || paymentError || !cart) {
    return (
      <div className="mt-24 flex justify-center">
        <div className="max-w-sm text-center">
          <p className="text-base font-medium text-zinc-900">
            Failed to load checkout
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            Please refresh the page or try again later.
          </p>
        </div>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="mt-24 text-center">
        <p className="text-base font-medium text-zinc-900">
          Nothing to checkout
        </p>
      </div>
    );
  }

  /* ---------------- calculations ---------------- */

  const total = cart.items.reduce((sum, item) => {
    const price =
      item.menuItem.offerPrice > 0
        ? item.menuItem.offerPrice
        : item.menuItem.price;

    return sum + price * item.quantity;
  }, 0);

  /* ---------------- actions ---------------- */

  const placeOrder = async () => {
    if (!selectedMethod) return;

    try {
      await createOrder({
        items: cart.items.map((item) => ({
          menuItemUuid: item.menuItem.uuid,
          quantity: item.quantity,
        })),
      }).unwrap();

      router.push("/order-success");
    } catch {
      // handled by disabled + retry UX
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <h1 className="text-3xl font-medium tracking-tight">
          Checkout
        </h1>

        {/* Order summary */}
        <div className="mt-10 border-t pt-6">
          {cart.items.map((item) => {
            const price =
              item.menuItem.offerPrice > 0
                ? item.menuItem.offerPrice
                : item.menuItem.price;

            return (
              <div
                key={item.uuid}
                className="flex justify-between py-2 text-sm"
              >
                <span>
                  {item.menuItem.itemName} × {item.quantity}
                </span>
                <span>₹{price * item.quantity}</span>
              </div>
            );
          })}

          <div className="mt-4 flex justify-between font-medium">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>

        {/* Payment methods */}
        <div className="mt-12 border-t pt-6">
          <h2 className="text-lg font-medium">Payment Method</h2>

          <div className="mt-4 space-y-4">
            {methods.map((method) => {
              const isEditable =
                hasFeature("UPDATE_PAYMENT") &&
                (method.details.type === "UPI" ||
                  method.details.type === "COD");

              return (
                <div
                  key={method.uuid}
                  className={`flex gap-4 rounded-lg border px-4 py-3 ${
                    selectedMethod === method.uuid
                      ? "border-zinc-900"
                      : "border-zinc-200"
                  }`}
                >
                  <input
                    type="radio"
                    checked={selectedMethod === method.uuid}
                    onChange={() => setSelectedMethod(method.uuid)}
                  />

                  <div className="flex-1">
                    <p className="font-medium">
                      {method.paymentName}
                    </p>

                    {editingMethod === method.uuid && isEditable ? (
                      <input
                        value={editedValue}
                        onChange={(e) =>
                          setEditedValue(e.target.value)
                        }
                        className="mt-1 w-full border px-2 py-1 text-sm"
                      />
                    ) : (
                      <p className="text-sm text-zinc-500">
                        {renderPaymentDetails(method.details)}
                      </p>
                    )}
                  </div>

                  {isEditable &&
                    (editingMethod === method.uuid ? (
                      <button
                        onClick={() => {
                          const updatedDetails =
                            method.details.type === "UPI"
                              ? {
                                  ...method.details,
                                  upiId: editedValue,
                                }
                              : {
                                  ...method.details,
                                  deliveryAddress: {
                                    ...method.details.deliveryAddress,
                                    line1: editedValue,
                                  },
                                };

                          /* ✅ IMPORTANT FIX */
                          updateMethod({
                            uuid: method.uuid,
                            details: JSON.stringify(updatedDetails),
                          });

                          setEditingMethod(null);
                        }}
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingMethod(method.uuid);
                          setEditedValue(
                            getEditableValue(method.details)
                          );
                        }}
                      >
                        Edit
                      </button>
                    ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* Place order */}
        <button
          onClick={placeOrder}
          disabled={!selectedMethod || placingOrder}
          className="mt-12 w-full rounded-lg bg-zinc-900 py-3 text-white disabled:opacity-50"
        >
          {placingOrder ? "Placing order…" : "Place Order"}
        </button>
      </div>
    </div>
  );
}
