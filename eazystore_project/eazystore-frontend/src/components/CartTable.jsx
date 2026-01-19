import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCartItems,
  addToCart,
  removeFromCart,
} from "../store/cart-slice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

export default function CartTable() {
  const dispatch = useDispatch();
  const cart = useSelector(selectCartItems);

  const subtotal = cart
    .reduce((acc, item) => acc + item.price * item.quantity, 0)
    .toFixed(2);

  const updateCartQuantity = (productId, quantity) => {
    const product = cart.find((item) => item.productId === productId);
    dispatch(
      addToCart({ product, quantity: quantity - (product?.quantity || 0) })
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-separate border-spacing-y-4">
        <thead>
          <tr className="text-sm uppercase tracking-wider text-gray-400">
            <th className="text-left px-6">Product</th>
            <th className="text-center px-6">Qty</th>
            <th className="text-center px-6">Price</th>
            <th className="text-center px-6">Remove</th>
          </tr>
        </thead>

        <tbody>
          {cart.map((item) => (
            <tr
              key={item.productId}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl text-gray-200 hover:bg-white/10 transition"
            >
              {/* Product */}
              <td className="px-6 py-4 flex items-center gap-4">
                <Link
                  to={`/products/${item.productId}`}
                  state={{ product: item }}
                  className="flex items-center gap-4"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover hover:scale-105 transition"
                  />
                  <span className="font-medium hover:underline">
                    {item.name}
                  </span>
                </Link>
              </td>

              {/* Quantity */}
              <td className="px-6 py-4 text-center">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateCartQuantity(
                      item.productId,
                      parseInt(e.target.value, 10) || 1
                    )
                  }
                  className="
                    w-20 text-center rounded-lg
                    bg-white/10 border border-white/20
                    py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500
                  "
                />
              </td>

              {/* Price */}
              <td className="px-6 py-4 text-center font-semibold">
                ${item.price.toFixed(2)}
              </td>

              {/* Remove */}
              <td className="px-6 py-4 text-center">
                <button
                  aria-label="remove-item"
                  onClick={() =>
                    dispatch(removeFromCart({ productId: item.productId }))
                  }
                  className="
                    w-9 h-9 rounded-full flex items-center justify-center
                    bg-red-500/10 text-red-400
                    hover:bg-red-500/20 transition
                  "
                >
                  <FontAwesomeIcon icon={faTimes} />
                </button>
              </td>
            </tr>
          ))}

          {/* Subtotal */}
          {cart.length > 0 && (
            <tr>
              <td colSpan="2"></td>
              <td className="text-right pr-6 text-gray-400 uppercase text-sm">
                Subtotal
              </td>
              <td className="px-6 py-4 text-xl font-bold text-indigo-400">
                ${subtotal}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
