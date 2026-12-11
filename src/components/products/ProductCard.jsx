import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Heart, ShoppingCart, Star } from "lucide-react";

// Safe localStorage read: never crashes on bad or missing data
const readList = (key) => {
    try {
        const data = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
};

const ProductCard = ({ product }) => {
    const [added, setAdded] = useState(false);
    const [wishlisted, setWishlisted] = useState(() =>
        readList("wishlistItems").some((item) => item.id === product.id)
    );
    const timerRef = useRef(null);

    // clear the "Added" timer if the card unmounts
    useEffect(() => () => clearTimeout(timerRef.current), []);

    const discount = product.discountPercentage ?? 0;
    const finalPrice = product.price * (1 - discount / 100);
    const outOfStock = product.stock === 0;

    // Only the fields the cart/wishlist pages need
    const snapshot = {
        id: product.id,
        title: product.title,
        price: product.price,
        discountPercentage: discount,
        thumbnail: product.thumbnail,
    };

    const handleAddToCart = () => {
        if (outOfStock) return;

        const cart = readList("cartItems");
        const exists = cart.some((item) => item.id === product.id);

        const updatedCart = exists
            ? cart.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
            : [...cart, { ...snapshot, quantity: 1 }];

        localStorage.setItem("cartItems", JSON.stringify(updatedCart));

        // Notify other components (Header badge) that the cart changed
        window.dispatchEvent(new Event("cartUpdated"));

        setAdded(true);
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setAdded(false), 1500);
    };

    const toggleWishlist = () => {
        const list = readList("wishlistItems");
        const exists = list.some((item) => item.id === product.id);

        const updated = exists
            ? list.filter((item) => item.id !== product.id)
            : [...list, snapshot];

        localStorage.setItem("wishlistItems", JSON.stringify(updated));
        window.dispatchEvent(new Event("wishlistUpdated"));
        setWishlisted(!exists);
    };

    return (
        <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white transition duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl">
            {/* Product Image */}
            <div className="relative overflow-hidden bg-primary-tint">
                <Link to={`/products/${product.id}`}>
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        loading="lazy"
                        className="h-56 w-full object-contain p-5 transition duration-500 group-hover:scale-105"
                    />
                </Link>

                {/* Discount badge (left) */}
                {discount >= 1 && (
                    <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-primary shadow-sm">
                        -{Math.round(discount)}%
                    </span>
                )}

                {/* Wishlist button (right) */}
                <button
                    type="button"
                    onClick={toggleWishlist}
                    aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    aria-pressed={wishlisted}
                    className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition ${
                        wishlisted
                            ? "bg-primary text-white"
                            : "bg-white text-slate-600 hover:bg-primary hover:text-white"
                    }`}
                >
                    <Heart size={18} className={wishlisted ? "fill-white" : ""} />
                </button>
            </div>

            {/* Product Details */}
            <div className="flex flex-1 flex-col p-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary">
                    {product.category?.replaceAll("-", " ")}
                </p>

                <Link to={`/products/${product.id}`}>
                    <h3 className="line-clamp-2 min-h-12 font-semibold text-slate-800 transition hover:text-primary">
                        {product.title}
                    </h3>
                </Link>

                {/* Rating */}
                <div className="mt-3 flex items-center gap-1">
                    <Star size={15} className="fill-accent text-accent" />
                    <span className="text-sm font-semibold text-slate-700">
                        {Number(product.rating).toFixed(1)}
                    </span>
                    <span className="text-xs text-slate-400">
                        ({product.reviews?.length || 0} reviews)
                    </span>
                </div>

                {/* Price */}
                <div className="mt-3 flex items-center gap-2">
                    <span className="text-lg font-bold text-primary">
                        ${finalPrice.toFixed(2)}
                    </span>
                    {discount >= 1 && (
                        <span className="text-sm text-slate-400 line-through">
                            ${product.price.toFixed(2)}
                        </span>
                    )}
                </div>

                {/* Add to Cart (mt-auto keeps buttons aligned across cards) */}
                <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={outOfStock}
                    className={`mt-auto flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold transition ${
                        outOfStock
                            ? "cursor-not-allowed bg-slate-200 text-slate-500"
                            : added
                            ? "bg-primary text-white"
                            : "bg-accent text-primary hover:bg-accent-hover"
                    }`}
                >
                    {added ? <Check size={17} /> : <ShoppingCart size={17} />}
                    {outOfStock ? "Out of Stock" : added ? "Added to Cart" : "Add to Cart"}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;