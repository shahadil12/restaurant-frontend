"use client";

import { cn } from "@/src/lib/utils";
import { useAddItemToCartMutation } from "../api/cartApi";

type MenuItemProps = {
  menuItemUuid: string;
  name: string;
  price: number;
  image?: string | null;
  disabled?: boolean;
};

export default function MenuItem({
  menuItemUuid,
  name,
  price,
  image,
  disabled = false,
}: MenuItemProps) {
  const [addItem, { isLoading }] = useAddItemToCartMutation();

  return (
    <div
      className={cn(
        "flex gap-4 py-6 border-b border-zinc-200",
        disabled && "opacity-50"
      )}
    >
      {/* Image */}
      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-zinc-100">
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-zinc-200" />
        )}
      </div>

      {/* Info */}
      <div className="flex-1">
        <h3 className="text-base font-medium text-zinc-900">
          {name}
        </h3>

        <p className="mt-1 text-sm text-zinc-500">
          Freshly prepared and served hot
        </p>

        <p className="mt-2 text-sm font-medium text-zinc-900">
          ₹{price}
        </p>

        {disabled && (
          <p className="mt-1 text-xs text-zinc-500">
            Currently unavailable
          </p>
        )}
      </div>

      {/* Action */}
      <div className="flex items-center">
        <button
          onClick={() => {
            console.log(menuItemUuid)
            addItem({ menuItemUuid, quantity: 1 })
          }
          }
          disabled={disabled || isLoading}
          className={cn(
            `
            rounded-md
            border
            px-4
            py-1
            text-sm
            transition
          `,
            disabled
              ? "border-zinc-200 text-zinc-400 cursor-not-allowed"
              : "border-zinc-300 hover:border-zinc-900",
            isLoading && "opacity-50 cursor-wait"
          )}
        >
          Add
        </button>
      </div>
    </div>
  );
}
