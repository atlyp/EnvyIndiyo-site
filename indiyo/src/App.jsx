import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import { Navbar } from "./Components/Navbar";
import { Footer } from "./Components/Footer";
import { CartDrawer } from "./Components/CartDrawer";
import { MobileListenBar } from "./Components/MobileListenBar";
import { Home } from "./Pages/Home";
import { Shopping } from "./Pages/Shopping";
import { SignUp } from "./Pages/SignUp";
import { NotFound } from "./Pages/NotFound";

// Archive pulls in three.js — load it only when visited.
const Archive = lazy(() => import("./Pages/Archive").then((m) => ({ default: m.Archive })));

/** Reset scroll on route change (anchor links handle their own scrolling). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

function App() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main id="main" key={pathname} className="page-enter">
        <Suspense fallback={<div className="min-h-[100svh]" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shopping />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/join" element={<SignUp />} />
          {/* legacy paths */}
          <Route path="/shopping" element={<Navigate to="/shop" replace />} />
          <Route path="/signup" element={<Navigate to="/join" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
      <MobileListenBar />
      <CartDrawer />
      <div className="grain" aria-hidden="true" />
    </>
  );
}

export default App;
