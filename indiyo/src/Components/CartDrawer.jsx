import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { closeCart, removeItem, setQty } from "../redux/cartSlice";
import { PRODUCTS, formatPrice } from "../data/products";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { FiMinus, FiPlus, FiX } from "./Icons";

export function CartDrawer() {
  const dispatch = useDispatch();
  const { items, open } = useSelector((s) => s.cart);
  const close = useCallback(() => dispatch(closeCart()), [dispatch]);
  useLockBodyScroll(open, close);

  const lines = items
    .map((i) => ({ ...i, product: PRODUCTS.find((p) => p.id === i.id) }))
    .filter((l) => l.product);
  const subtotal = lines.reduce((n, l) => n + l.product.price * l.qty, 0);

  return (
    <div className={`fixed inset-0 z-[70] ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
      <div
        onClick={close}
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-line bg-coal transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-6 md:h-20">
          <p className="label">Bag <span className="text-ash">({lines.reduce((n, l) => n + l.qty, 0)})</span></p>
          <button onClick={close} className="grid size-10 place-items-center rounded-full hover:bg-bone/10" aria-label="Close bag" tabIndex={open ? 0 : -1}>
            <FiX className="text-xl" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="display mb-3 text-5xl">Your bag is empty</p>
            <p className="mb-8 text-ash">New drops land here first. Get on the list so you don't miss them.</p>
            <Link to="/shop" onClick={close} className="btn btn-primary" tabIndex={open ? 0 : -1}>Shop the store</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {lines.map((l) => (
                <li key={`${l.id}-${l.size}`} className="flex gap-4 py-5">
                  <div className="aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-md bg-[#ebe8e2]">
                    <img src={l.product.image} alt="" className="size-full object-contain p-1.5" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <p className="font-medium leading-snug">{l.product.title}</p>
                      <p className="shrink-0 tabular-nums">{formatPrice(l.product.price * l.qty)}</p>
                    </div>
                    {l.size && <p className="label mt-1 text-ash">Size {l.size}</p>}
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-full border border-line">
                        <button className="grid size-8 place-items-center" aria-label="Decrease quantity" onClick={() => dispatch(setQty({ ...l, qty: l.qty - 1 }))}><FiMinus /></button>
                        <span className="w-6 text-center text-sm tabular-nums">{l.qty}</span>
                        <button className="grid size-8 place-items-center" aria-label="Increase quantity" onClick={() => dispatch(setQty({ ...l, qty: l.qty + 1 }))}><FiPlus /></button>
                      </div>
                      <button className="label text-ash hover:text-bone" onClick={() => dispatch(removeItem(l))}>Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <div className="mb-1 flex justify-between">
                <span className="label text-ash">Subtotal</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <p className="mb-5 text-xs text-bone/40">Shipping and taxes calculated at checkout.</p>
              <button className="btn btn-ember w-full" onClick={() => alert("Checkout isn't connected yet — hook up Shopify / Stripe here.")}>
                Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
