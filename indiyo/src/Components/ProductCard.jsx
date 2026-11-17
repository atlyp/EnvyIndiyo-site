import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router";
import { addItem } from "../redux/cartSlice";
import { formatPrice } from "../data/products";

/**
 * Product tile. Desktop: actions live in a tray that slides up on hover.
 * Mobile: actions sit under the info as tap-sized controls (no hover).
 */
export function ProductCard({ product, priority = false }) {
  const dispatch = useDispatch();
  const [size, setSize] = useState(null);
  const soldOut = !product.inStock;
  const add = () => size && dispatch(addItem({ id: product.id, size }));

  const sizePicker = (compact) => (
    <div className={`flex flex-1 gap-1 ${compact ? "flex-wrap" : ""}`} role="radiogroup" aria-label="Size">
      {product.sizes.map((s) => (
        <button
          key={s}
          role="radio"
          aria-checked={size === s}
          onClick={() => setSize(s)}
          className={`label rounded transition-colors ${compact ? "h-9 min-w-9 flex-1 border border-line" : "h-10 flex-1"} ${
            size === s ? "border-bone bg-bone text-ink" : "text-bone/70 hover:bg-bone/10"
          }`}
        >
          {s}
        </button>
      ))}
    </div>
  );

  return (
    <article className="group">
      <div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-md bg-white md:mb-5 md:rounded-lg">
        <img
          src={product.image}
          alt={product.title}
          loading={priority ? "eager" : "lazy"}
          className={`absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04] ${
            soldOut ? "opacity-80 grayscale-[30%]" : ""
          }`}
        />
        <span
          className={`label absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[9px] md:top-4 md:left-4 md:px-3 md:py-1.5 md:text-[10px] ${
            soldOut ? "bg-ink text-bone" : "bg-ember text-ink"
          }`}
        >
          {soldOut ? "Sold out" : "Available"}
        </span>

        {/* Desktop hover tray */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-[calc(100%+1rem)] rounded-md bg-ink/90 p-3 backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-focus-within:translate-y-0 group-hover:translate-y-0 md:block">
          {soldOut ? (
            <Link to="/join" className="label flex h-10 items-center justify-center text-bone hover:text-ember">
              Notify me when it's back
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              {sizePicker(false)}
              <button disabled={!size} onClick={add} className="label h-10 rounded bg-ember px-4 text-ink transition-opacity disabled:opacity-40">
                Add
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1 md:flex-row md:items-start md:justify-between md:gap-4">
        <div>
          <h3 className="text-[0.95rem] font-medium leading-snug md:text-lg md:leading-tight">{product.title}</h3>
          <p className="label mt-1 hidden text-ash md:mt-1.5 md:block">{product.category}</p>
        </div>
        <p className={`shrink-0 text-[0.95rem] tabular-nums md:text-lg ${soldOut ? "text-ash" : ""}`}>
          {formatPrice(product.price)}
        </p>
      </div>

      {/* Mobile actions */}
      <div className="mt-3 md:hidden">
        {soldOut ? (
          <Link to="/join" className="label inline-flex h-9 items-center gap-1.5 text-[10px] text-ember">
            Notify me <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <div className="space-y-2">
            {sizePicker(true)}
            <button disabled={!size} onClick={add} className="btn btn-ember h-10 w-full text-[10px] disabled:opacity-40">
              {size ? "Add to bag" : "Pick a size"}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
