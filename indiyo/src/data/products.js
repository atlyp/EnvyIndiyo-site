/**
 * Store catalogue. Set `inStock: true` to make a product purchasable;
 * sold-out products show a "Notify me" action that routes to the list.
 */
export const PRODUCTS = [
  {
    id: "envy-my-northface",
    title: "Envy My Northface",
    category: "Outerwear",
    price: 9378,
    inStock: false,
    image: "/img/merch-northface.webp",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "covet-my-gucci",
    title: "Covet My Gucci",
    category: "Outerwear",
    price: 5037,
    inStock: false,
    image: "/img/merch-gucci.webp",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "ache-for-my-moncler",
    title: "Ache For My Moncler",
    category: "Outerwear",
    price: 30000,
    inStock: false,
    image: "/img/merch-moncler.webp",
    sizes: ["S", "M", "L", "XL"],
  },
];

export const formatPrice = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
