import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Lenis from "lenis";
import { LocaleShell } from "@/components/layout/Layout";
import { recalledLocale } from "@/i18n/LocaleContext";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import About from "@/pages/About";
import Wholesale from "@/pages/Wholesale";
import Contact from "@/pages/Contact";
import Policy from "@/pages/Policy";
import NotFound from "@/pages/NotFound";

function RootRedirect() {
    return <Navigate to={`/${recalledLocale()}`} replace />;
}

function App() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const lenis = new Lenis({ lerp: 0.1 });
        let rafId;
        const raf = (time) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<RootRedirect />} />
                    <Route path="/:locale" element={<LocaleShell />}>
                        <Route index element={<Home />} />
                        <Route path="products" element={<Products />} />
                        <Route path="products/:slug" element={<ProductDetail />} />
                        <Route path="about" element={<About />} />
                        <Route path="wholesale" element={<Wholesale />} />
                        <Route path="contact" element={<Contact />} />
                        <Route path="policies/:policyKey" element={<Policy />} />
                        <Route path="*" element={<NotFound />} />
                    </Route>
                    <Route path="*" element={<RootRedirect />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
