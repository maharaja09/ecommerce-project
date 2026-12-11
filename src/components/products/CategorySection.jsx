import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import api from "../../services/api";

const CATEGORY_LIMIT = 6; // matches the 6-column grid on desktop

const CategorySection = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0); // bump to retry

    useEffect(() => {
        const controller = new AbortController();

        const fetchCategories = async () => {
            try {
                setLoading(true);
                setError("");

                // Fetch categories and (lightweight) products in parallel
                const [categoryResponse, productResponse] = await Promise.all([
                    api.get("/products/categories", { signal: controller.signal }),
                    api.get("/products?limit=0&select=category,thumbnail", {
                        signal: controller.signal,
                    }),
                ]);

                const categoryData = categoryResponse.data;
                const productData = productResponse.data.products;

                // Attach an image and a product count to every category
                const formatted = categoryData
                    .map((category) => {
                        const items = productData.filter(
                            (product) => product.category === category.slug
                        );
                        return {
                            ...category,
                            image: items[0]?.thumbnail || "",
                            count: items.length,
                        };
                    })
                    .filter((category) => category.count > 0)
                    .slice(0, CATEGORY_LIMIT);

                setCategories(formatted);
            } catch (err) {
                if (err.code === "ERR_CANCELED") return; // component unmounted
                console.error("Category API Error:", err);
                setError("Unable to load categories. Please try again.");
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };

        fetchCategories();
        return () => controller.abort();
    }, [attempt]);

    let content;

    if (loading) {
        content = (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
                {Array.from({ length: CATEGORY_LIMIT }).map((_, i) => (
                    <div key={i}>
                        <div className="aspect-square animate-pulse rounded-2xl bg-primary-tint" />
                        <div className="mx-auto mt-3 h-3 w-16 animate-pulse rounded bg-primary-tint" />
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
                    className="mt-4 rounded-full bg-accent px-6 py-2 font-bold text-primary transition hover:bg-accent-hover"
                >
                    Retry
                </button>
            </div>
        );
    } else if (categories.length === 0) {
        content = (
            <p className="py-12 text-center text-slate-500">No categories available right now.</p>
        );
    } else {
        content = (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
                {categories.map((category) => (
                    <Link
                        key={category.slug}
                        to={`/products?category=${category.slug}`}
                        className="group"
                    >
                        <div className="relative aspect-square overflow-hidden rounded-2xl bg-primary-tint shadow-sm ring-1 ring-slate-100 transition group-hover:shadow-lg">
                            {category.image && (
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                />
                            )}

                            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/85 via-primary-dark/10 to-transparent" />

                            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                                <span className="text-sm font-bold leading-tight text-white md:text-base">
                                    {category.name}
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-primary transition group-hover:bg-accent">
                                    <ArrowUpRight size={18} />
                                </span>
                            </div>
                        </div>

                        <p className="mt-3 text-center text-xs font-medium text-slate-500">
                            {category.count} {category.count === 1 ? "Product" : "Products"}
                        </p>
                    </Link>
                ))}
            </div>
        );
    }

    return (
        <section className="bg-white py-16 md:py-20">
            <div className="site-container">
                {/* Section heading: always visible, so nothing jumps when data loads */}
                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <span className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Explore Collections
                        </span>
                        <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
                            Shop by Category
                            <span className="mt-3 block h-1 w-12 rounded-full bg-accent" />
                        </h2>
                        <p className="mt-3 text-slate-500">
                            Explore our wide range of products across different categories.
                        </p>
                    </div>

                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 font-semibold text-primary transition hover:gap-3 hover:text-primary-dark"
                    >
                        View All <ArrowUpRight size={20} />
                    </Link>
                </div>

                {content}
            </div>
        </section>
    );
};

export default CategorySection;