type CartItemProps = {
  name: string;
  price: number;
  quantity: number;
};

export default function CartItem({
  name,
  price,
  quantity,
}: CartItemProps) {
  return (
    <div className="border rounded p-4 flex justify-between items-center">
      <div>
        <h2 className="font-semibold">
          {name}
        </h2>
        <p className="text-sm text-gray-600">
          ₹{price} × {quantity}
        </p>
      </div>

      <div className="font-semibold">
        ₹{price * quantity}
      </div>
    </div>
  );
}
