import React, { useMemo } from "react";
import PageTitle from "./PageTitle";
import { Link } from "react-router-dom";
import emptyCartImage from "../assets/util/emptycart.png";
import { useSelector } from "react-redux";
import { selectCartItems } from "../store/cart-slice";
import CartTable from "./CartTable";
import { selectUser, selectIsAuthenticated } from "../store/auth-slice";

export default function Cart() {
  const cart = useSelector(selectCartItems);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);

  const isAddressIncomplete = useMemo(() => {
    if (!isAuthenticated) return false;
    if (!user.address) return true;
    const { street, city, state, postalCode, country } = user.address;
    return !street || !city || !state || !postalCode || !country;
  }, [user]);

  const isCartEmpty = useMemo(() => cart.length === 0, [cart.length]);

  return (
    <div className="min-h-screen bg-darkbg py-14 font-primary">
      <div className="max-w-5xl mx-auto px-6">
        <PageTitle title="Your Cart" />

        {!isCartEmpty ? (
          <div className="mt-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl">
            {isAddressIncomplete && (
              <p className="text-red-400 text-lg text-center mb-6">
                Please complete your address in profile to proceed to checkout.
              </p>
            )}

            <CartTable />

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-between gap-6 mt-10">
              <Link
                to="/home"
                className="flex-1 text-center py-3 rounded-xl text-lg font-semibold
                bg-white/10 border border-white/20 hover:bg-white/20 transition"
              >
                ← Continue Shopping
              </Link>

              <Link
                to={isAddressIncomplete ? "#" : "/checkout"}
                onClick={(e) => isAddressIncomplete && e.preventDefault()}
                className={`flex-1 text-center py-3 rounded-xl text-lg font-semibold transition
                ${
                  isAddressIncomplete
                    ? "bg-gray-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-indigo-500 to-violet-600 hover:opacity-90"
                }`}
              >
                Proceed to Checkout →
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-14 text-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-10 shadow-xl">
            <p className="text-gray-300 text-lg mb-6">
              Your cart is currently empty. Let’s find something you’ll love.
            </p>

            <img
              src={emptyCartImage}
              alt="Empty Cart"
              className="max-w-[280px] mx-auto mb-8 opacity-90"
            />

            <Link
              to="/home"
              className="inline-block px-8 py-3 rounded-xl text-lg font-semibold
              bg-gradient-to-r from-indigo-500 to-violet-600 hover:opacity-90 transition"
            >
              Browse Products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
