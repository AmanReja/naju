// src/pages/CartPage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useCart } from "../Context/CartContext";

// Utility function to dynamically load Razorpay checkout script
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, cartSubtotal } =
    useCart();
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccessData, setPaymentSuccessData] = useState(null);

  const navigate = useNavigate();

  const shipping = cartSubtotal > 1499 || cartSubtotal === 0 ? 0 : 99;
  const grandTotal = Math.max(0, cartSubtotal - discount + shipping);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.toUpperCase() === "MAGIC10") {
      const discountVal = Math.round(cartSubtotal * 0.1);
      setDiscount(discountVal);
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Invalid code. Try 'MAGIC10' for 10% off");
    }
  };

  // RAZORPAY INTEGRATION HANDLER
  const handleRazorpayCheckout = async () => {
    if (grandTotal <= 0) return;

    setIsProcessing(true);

    // 1. Ensure Razorpay SDK is loaded
    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      alert("Failed to load Razorpay payment gateway. Please check your internet connection.");
      setIsProcessing(false);
      return;
    }

    // 2. Razorpay popup configuration options
    // NOTE: Replace "rzp_test_YOUR_KEY_HERE" with your actual key from Razorpay Dashboard
    // Or set VITE_RAZORPAY_KEY_ID in your .env file
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_YOUR_KEY_HERE",
      amount: grandTotal * 100, // Amount in lowest denomination (paise): ₹100 = 10000 paise
      currency: "INR",
      name: "NajuMagic Academy",
      description: `Order of ${cartItems.length} magic item(s)`,
      image: "https://cdn-icons-png.flaticon.com/512/3132/3132738.png", // Brand icon
      
      // If you generate an order_id from your Node/Express backend:
      // order_id: "order_DBJOWzybf0sJbb", 

      handler: function (response) {
        // Payment Succeeded!
        setIsProcessing(false);
        setPaymentSuccessData({
          paymentId: response.razorpay_payment_id,
          amount: grandTotal,
        });

        // Clear the user's cart
        clearCart();
      },

      prefill: {
        name: "Magic Enthusiast",
        email: "student@najumagic.com",
        contact: "9876543210",
      },

      notes: {
        address: "NajuMagic Academy, India",
        itemsPurchased: cartItems.map((i) => `${i.name} (x${i.quantity})`).join(", "),
      },

      theme: {
        color: "#d97735", // Matches NajuMagic accent theme
      },

      modal: {
        ondismiss: function () {
          setIsProcessing(false);
        },
      },
    };

    try {
      const razorpayInstance = new window.Razorpay(options);

      razorpayInstance.on("payment.failed", function (response) {
        setIsProcessing(false);
        alert(`Payment Failed: ${response.error.description}`);
      });

      // 3. Open the Razorpay Popup
      razorpayInstance.open();
    } catch (err) {
      console.error("Razorpay popup error:", err);
      setIsProcessing(false);
      alert("Something went wrong while initializing payment.");
    }
  };

  // SUCCESS SCREEN AFTER COMPLETED PAYMENT
  if (paymentSuccessData) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-5 py-20 bg-[#f8f6f0] dark:bg-[#0c0c14] text-[#17172b] dark:text-white transition-colors">
        <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center mb-6 text-emerald-500">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-black mb-2 text-center">Payment Successful!</h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-md text-center mb-4">
          Thank you for your order! Your magic kit & props are being prepared for dispatch.
        </p>

        <div className="bg-white dark:bg-[#141422] p-4 rounded-xl border border-gray-200 dark:border-white/10 text-xs space-y-2 mb-8 w-full max-w-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Payment ID:</span>
            <span className="font-mono font-bold text-[#d97735]">{paymentSuccessData.paymentId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Amount Paid:</span>
            <span className="font-bold">₹{paymentSuccessData.amount.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Status:</span>
            <span className="text-emerald-500 font-bold">Confirmed</span>
          </div>
        </div>

        <button
          onClick={() => navigate("/shop")}
          className="inline-flex items-center gap-2 rounded-xl bg-[#d97735] hover:bg-[#c5672b] px-7 py-3.5 font-bold text-white transition active:scale-95 shadow-lg shadow-orange-950/20"
        >
          <ArrowLeft size={18} /> Continue Shopping
        </button>
      </div>
    );
  }

  // EMPTY CART SCREEN
  if (cartItems.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-5 py-20 bg-[#f8f6f0] dark:bg-[#0c0c14] text-[#17172b] dark:text-white transition-colors">
        <div className="w-24 h-24 rounded-full bg-amber-100 dark:bg-amber-400/10 flex items-center justify-center mb-6">
          <ShoppingBag className="w-12 h-12 text-[#d97735] dark:text-amber-400" />
        </div>
        <h2 className="text-3xl font-black mb-2">Your Cart is Empty</h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-md text-center mb-8">
          Looks like you haven't added any magic essentials yet. Explore our
          collection to begin your performance journey.
        </p>
        <button
          onClick={() => navigate("/shop")}
          className="inline-flex items-center gap-2 rounded-xl bg-[#d97735] hover:bg-[#c5672b] px-7 py-3.5 font-bold text-white transition active:scale-95 shadow-lg shadow-orange-950/20"
        >
          <ArrowLeft size={18} /> Explore Magic Store
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f6f0] dark:bg-[#0c0c14] text-[#17172b] dark:text-white py-12 px-5 sm:px-8 lg:px-10 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Header Breadcrumb */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-white/10">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black">Your Shopping Cart</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Review items before proceeding to checkout
            </p>
          </div>

          <button
            onClick={clearCart}
            className="text-xs font-bold text-red-500 hover:text-red-700 dark:hover:text-red-400"
          >
            Clear All Items
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#141422] border border-gray-200 dark:border-white/10 shadow-sm transition"
              >
                {/* Product Thumbnail */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover"
                />

                {/* Details */}
                <div className="flex-1 text-center sm:text-left">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#d97735]">
                    {item.category}
                  </span>
                  <h3 className="font-bold text-base sm:text-lg">{item.name}</h3>
                  <p className="text-sm font-black mt-1">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 bg-gray-100 dark:bg-white/5 rounded-xl px-3 py-1.5 border border-gray-200 dark:border-white/10">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1 hover:text-[#d97735] transition"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="text-sm font-bold w-6 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1 hover:text-[#d97735] transition"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                {/* Total & Remove */}
                <div className="flex sm:flex-col items-center justify-between w-full sm:w-auto gap-4">
                  <span className="font-black text-base">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition"
                    title="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#d97735] hover:underline pt-4"
            >
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>

          {/* Order Summary Checkout Card */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl bg-white dark:bg-[#141422] border border-gray-200 dark:border-white/10 p-6 shadow-sm sticky top-28">
              <h2 className="text-xl font-black mb-5">Order Summary</h2>

              {/* Promo input */}
              <form onSubmit={handleApplyPromo} className="mb-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Coupon (try MAGIC10)"
                    disabled={promoApplied}
                    className="flex-1 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs outline-none uppercase font-bold"
                  />
                  <button
                    type="submit"
                    disabled={promoApplied}
                    className="bg-[#17172b] dark:bg-amber-400 text-white dark:text-[#0c0c14] px-4 py-2.5 rounded-xl text-xs font-bold transition disabled:opacity-50"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-[11px] text-red-500 font-semibold mt-1">
                    {promoError}
                  </p>
                )}
                {promoApplied && (
                  <p className="text-[11px] text-emerald-500 font-semibold mt-1">
                    Coupon applied successfully!
                  </p>
                )}
              </form>

              {/* Subtotal lines */}
              <div className="space-y-3 text-sm border-b border-gray-100 dark:border-white/10 pb-5">
                <div className="flex justify-between text-gray-500 dark:text-gray-400">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#17172b] dark:text-white">
                    ₹{cartSubtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-emerald-500 font-semibold">
                    <span>Discount</span>
                    <span>-₹{discount.toLocaleString("en-IN")}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-500 dark:text-gray-400">
                  <span>Shipping</span>
                  <span className="font-bold text-[#17172b] dark:text-white">
                    {shipping === 0 ? "FREE" : `₹${shipping}`}
                  </span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="flex justify-between items-center py-5">
                <span className="text-base font-black">Total Amount</span>
                <span className="text-2xl font-black text-[#d97735]">
                  ₹{grandTotal.toLocaleString("en-IN")}
                </span>
              </div>

              {/* RAZORPAY CHECKOUT BUTTON */}
              <button
                disabled={isProcessing}
                onClick={handleRazorpayCheckout}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-[#d97735] hover:bg-[#c5672b] text-white font-bold text-sm shadow-xl shadow-orange-950/20 active:scale-95 transition disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Connecting Gateway...
                  </>
                ) : (
                  <>
                    Pay with Razorpay <ArrowRight size={18} />
                  </>
                )}
              </button>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span>UPI, Cards, NetBanking via Razorpay</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}