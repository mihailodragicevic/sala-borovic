import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MotionConfig, motion } from "motion/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MobileCallButton } from "./MobileCallButton";

/** Zajednički okvir svih stranica. Meni i podnožje ostaju, menja se samo sadržaj. */
export const Layout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className="min-h-screen">
        <Suspense fallback={<div className="min-h-screen" />}>
          <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
            <Outlet />
          </motion.div>
        </Suspense>
      </main>
      <Footer />
      <MobileCallButton />
    </MotionConfig>
  );
};
