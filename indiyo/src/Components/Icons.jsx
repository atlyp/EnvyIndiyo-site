import { FaAmazon } from "react-icons/fa";
import { SiApplemusic, SiPandora, SiTidal } from "react-icons/si";

export { FiArrowUpRight, FiArrowRight, FiX, FiMinus, FiPlus, FiShoppingBag, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const BRAND = {
  apple: SiApplemusic,
  tidal: SiTidal,
  amazon: FaAmazon,
  pandora: SiPandora,
};

export function BrandIcon({ name, className }) {
  const Icon = BRAND[name];
  return Icon ? <Icon className={className} aria-hidden="true" /> : null;
}
