import React, { useMemo, useState } from "react";
import { ShoppingCart, ImageIcon } from "lucide-react";

// Mock image data (unique items)
const initialImages = [
  {
    id: 1,
    name: "Golden Hour Mountains",
    price: 19,
    url: "https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 2,
    name: "City Lights",
    price: 24,
    url: "https://images.pexels.com/photos/220769/pexels-photo-220769.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 3,
    name: "Forest Pathway",
    price: 15,
    url: "https://images.pexels.com/photos/572688/pexels-photo-572688.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 4,
    name: "Desert Dunes",
    price: 18,
    url: "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 5,
    name: "Ocean Horizon",
    price: 22,
    url: "https://images.pexels.com/photos/1483053/pexels-photo-1483053.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 6,
    name: "Snowy Peaks",
    price: 20,
    url: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];

function App() {
  // Milestone 1: main layout & product display
  const [availableImages, setAvailableImages] = useState(initialImages);
  const [cartItems, setCartItems] = useState([]);

  // Milestone 2: cart functionality
  const handleBuy = (image) => {
    setCartItems((current) => {
      const alreadyInCart = current.some((item) => item.id === image.id);
      if (alreadyInCart) {
        return current;
      }
      return [...current, image];
    });
  };

  // Milestone 3: Pay & removal logic
  const handlePayment = () => {
    if (cartItems.length === 0) return;

    const cartIds = new Set(cartItems.map((item) => item.id));

    // 1. Remove purchased items from availableImages
    setAvailableImages((current) =>
      current.filter((image) => !cartIds.has(image.id))
    );

    // 2. Clear cart
    setCartItems([]);

    // 3. Show confirmation
    alert("Thank you for your purchase!");
  };

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price, 0),
    [cartItems]
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/30">
              <ImageIcon className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">
                Picture Store
              </h1>
              <p className="text-xs text-slate-400">
                Browse unique images and build your perfect collection.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-2 rounded-full bg-slate-800/80 px-3 py-1.5 border border-slate-700">
              <ShoppingCart className="h-4 w-4 text-slate-300" />
              <span className="text-slate-200 font-medium">
                Cart: {cartItems.length}
              </span>
              <span className="h-4 w-px bg-slate-700" />
              <span className="text-slate-400">
                Total:{" "}
                <span className="font-semibold text-slate-100">
                  ${cartTotal.toFixed(2)}
                </span>
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main content: product grid + cart sidebar */}
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-6 grid gap-6 lg:grid-cols-[minmax(0,2.2fr)_minmax(260px,0.9fr)]">
          {/* Product grid */}
          <section>
            <div className="flex items-end justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold tracking-tight">
                  Available Images
                </h2>
                <p className="text-xs text-slate-400">
                  Click &quot;Buy&quot; to add an image to your cart.
                </p>
              </div>
              <span className="text-xs text-slate-400">
                {availableImages.length} unique items
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {availableImages.map((image) => (
                // Individual product card
                <article
                  key={image.id}
                  className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 shadow-sm shadow-slate-900/60 flex flex-col"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={image.url}
                      alt={image.name}
                      className="h-40 w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-70" />
                  </div>

                  <div className="flex flex-1 flex-col p-3">
                    <h3 className="text-sm font-semibold text-slate-50 line-clamp-1">
                      {image.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      High-resolution royalty-free stock image.
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-sm font-semibold text-sky-300">
                        ${image.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleBuy(image)}
                        disabled={cartItems.some((item) => item.id === image.id)}
                        className="inline-flex items-center justify-center rounded-full bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-sm shadow-sky-500/40 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                      >
                        {cartItems.some((item) => item.id === image.id)
                          ? "In cart"
                          : "Buy"}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Cart sidebar */}
          <aside className="h-fit rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-lg shadow-slate-950/60 lg:sticky lg:top-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-800">
                  <ShoppingCart className="h-4 w-4 text-slate-200" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold">Shopping Cart</h2>
                  <p className="text-[11px] text-slate-400">
                    Images you&apos;re about to purchase appear here.
                  </p>
                </div>
              </div>
            </div>

            {cartItems.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/60 p-4 text-center text-xs text-slate-500">
                <p className="font-medium text-slate-300 mb-1">
                  Your cart is empty
                </p>
                <p>Add images by clicking the Buy button in the gallery.</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs"
                  >
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-100 line-clamp-1">
                        {item.name}
                      </span>
                    </div>
                    <span className="ml-3 font-semibold text-sky-300">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 space-y-2 text-xs text-slate-400">
              <div className="flex items-center justify-between">
                <span>Items</span>
                <span className="font-medium text-slate-100">
                  {cartItems.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Total</span>
                <span className="font-semibold text-sky-300">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePayment}
              disabled={cartItems.length === 0}
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 shadow-sm shadow-emerald-500/40 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500"
            >
              Pay and complete purchase
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;


