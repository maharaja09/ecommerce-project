import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp } from "lucide-react";

import api from "../../services/api";
import ProductCard from "./ProductCard";

const PRODUCT_LIMIT = 8;

const TrendingProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0); // bump to retry

    useEffect(() => {
        const controller = new AbortController();

        const fetchTrendingProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/products", {
                    params: {
                        sortBy: "rating",
                        order: "desc",
                        limit: PRODUCT_LIMIT,
                        skip: PRODUCT_LIMIT, // skip the 8 shown in Featured Products
                    },
                    signal: controller.signal,
                });

                setProducts(response.data.products);
            } catch (err) {
                if (err.code === "ERR_CANCELED") return; // component unmounted
                console.error("Trending Products API Error:", err);
                setError("Unable to load trending products. Please try again.");
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };

        fetchTrendingProducts();
        return () => controller.abort();
    }, [attempt]);

    let content;

    if (loading) {
        content = (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: PRODUCT_LIMIT }).map((_, index) => (
                    <div
                        key={index}
                        className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100"
                    >
                        <div className="h-56 bg-primary-tint" />
                        <div className="space-y-3 p-4">
                            <div className="h-3 w-1/3 rounded bg-primary-tint" />
                            <div className="h-5 rounded bg-primary-tint" />
                            <div className="h-5 w-1/2 rounded bg-primary-tint" />
                            <div className="h-10 rounded-full bg-primary-tint" />
                        </div>
                    </div>
                ))}
            </div>
        );
    } else if (error) {
        content = (
            <div className="rounded-2xl bg-primary-tint py-12 text-center">
                <p className="text-red-600">{error}</p>
                <button
                    onClick={() => setAttempt((n) => n + 1)}
                    className="mt-4 rounded-full bg-accent px-6 py-3 font-bold text-primary transition hover:bg-accent-hover"
                >
                    Try Again
                </button>
            </div>
        );
    } else if (products.length === 0) {
        content = (
            <p className="py-12 text-center text-slate-500">
                No trending products right now.
            </p>
        );
    } else {
        content = (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        );
    }

    return (
        <section className="bg-white py-16 md:py-20">
            <div className="site-container">
                {/* Section Heading */}
                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">
                            <TrendingUp size={16} className="text-accent" />
                            Popular Right Now
                        </div>

                        <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
                            Trending Products
                            <span className="mt-3 block h-1 w-12 rounded-full bg-accent" />
                        </h2>

                        <p className="mt-3 text-slate-500">
                            Explore our highest-rated products and customer favourites.
                        </p>
                    </div>

                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 font-semibold text-primary transition hover:gap-3 hover:text-primary-dark"
                    >
                        Explore All
                        <ArrowRight size={19} />
                    </Link>
                </div>

                {content}
            </div>
        </section>
    );
};

export default TrendingProducts;