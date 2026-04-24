import { useState } from "react";
import Hero from "./components/Hero.jsx";
import Collection from "./components/Collection.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import Lore from "./components/Lore.jsx";
import Footer from "./components/Footer.jsx";
import { CartBadge, CartDrawer } from "./components/Cart.jsx";
import GrainLayer from "./components/ornaments/GrainLayer.jsx";
import Vignette from "./components/ornaments/Vignette.jsx";

const BRAND_CAPS = "HOOR·ART";

export default function App() {
  const [active, setActive] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const scrollToVault = () => {
    const el = document.getElementById("vault");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative min-h-screen text-bone">
      <GrainLayer />
      <Vignette />
      <CartBadge items={cart} onOpen={() => setCartOpen(true)} />
      <Hero onEnter={scrollToVault} brandCaps={BRAND_CAPS} />
      <Collection onOpen={setActive} />
      <Lore />
      <Footer />
      {active && <ProductDetail product={active} onClose={() => setActive(null)} onAdd={(p) => setCart((c) => [...c, p])} />}
      <CartDrawer items={cart} open={cartOpen} onClose={() => setCartOpen(false)} onRemove={(i) => setCart((c) => c.filter((_, idx) => idx !== i))} />
    </div>
  );
}
