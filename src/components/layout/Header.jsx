import { useEffect, useState } from "react";
import {
    Search, UserRound, Heart, ShoppingCart, Menu, X, Truck, Mail, Phone,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/Header/logo.svg";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/products" },
    { name: "Electronics", path: "/products?category=electronics" },
    { name: "Fashion", path: "/products?category=fashion" },
    { name: "About", path: "/about" },
];

// Safe localStorage count (cart = sum of quantities, wishlist = number of items)
const readCount = (key, sumQuantity = false) => {
    try {
        const list = JSON.parse(localStorage.getItem(key) || "[]");
        if (!Array.isArray(list)) return 0;
        return sumQuantity
            ? list.reduce((sum, item) => sum + (item.quantity || 1), 0)
            : list.length;
    } catch {
        return 0;
    }
};

const SearchField = ({ query, onQueryChange, onSubmit }) => (
    <form
        onSubmit={onSubmit}
        role="search"
        className="flex w-full items-center rounded-full border border-slate-200 bg-slate-50 py-1 pl-4 pr-1 transition focus-within:border-primary focus-within:bg-white focus-within:ring-2 focus-within:ring-accent/60"
    >
        <Search size={20} className="shrink-0 text-slate-400" />
        <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
            className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-none"
        />
        <button
            type="submit"
            aria-label="Search"
            className="shrink-0 rounded-full bg-accent px-5 py-2 text-sm font-bold text-primary transition hover:bg-accent-hover"
        >
            Search
        </button>
    </form>
);

const ActionLink = ({ to, label, icon: Icon, count = 0, className = "" }) => (
    <Link
        to={to}
        aria-label={label}
        className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-primary transition hover:bg-primary-tint ${className}`}
    >
        <span className="relative">
            <Icon size={22} />
            {count > 0 && (
                <span className="absolute -right-2.5 -top-2 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-primary">
                    {count}
                </span>
            )}
        </span>
        <span className="hidden whitespace-nowrap text-xs font-medium md:block">
            {label}
        </span>
    </Link>
);

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [cartCount, setCartCount] = useState(() => readCount("cartItems", true));
    const [wishlistCount, setWishlistCount] = useState(() => readCount("wishlistItems"));

    const navigate = useNavigate();
    const location = useLocation();
    const current = location.pathname + location.search;
    const isActive = (path) => current === path;

    // Keep the badges in sync with ProductCard (same tab) and other tabs
    useEffect(() => {
        const update = () => {
            setCartCount(readCount("cartItems", true));
            setWishlistCount(readCount("wishlistItems"));
        };
        window.addEventListener("cartUpdated", update);
        window.addEventListener("wishlistUpdated", update);
        window.addEventListener("storage", update);
        return () => {
            window.removeEventListener("cartUpdated", update);
            window.removeEventListener("wishlistUpdated", update);
            window.removeEventListener("storage", update);
        };
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        const q = query.trim();
        if (!q) return;
        navigate(`/products?search=${encodeURIComponent(q)}`);
        setMenuOpen(false);
    };

    return (
        <>
            {/* Top bar (desktop only) */}
            <div className="hidden bg-primary-dark text-white md:block">
                <div className="site-container flex items-center justify-between py-2 text-xs">
                    <p className="flex items-center gap-2">
                        <Truck size={14} className="text-accent" />
                        Free shipping on orders over $50
                    </p>
                    <div className="flex items-center gap-6 text-white/80">
                        <a
                            href="mailto:support@swootechmart.com"
                            className="flex items-center gap-1.5 transition hover:text-accent"
                        >
                            <Mail size={13} className="text-accent" />
                            support@swootechmart.com
                        </a>
                        <a
                            href="tel:+919876543210"
                            className="flex items-center gap-1.5 transition hover:text-accent"
                        >
                            <Phone size={13} className="text-accent" />
                            +91 98765 43210
                        </a>
                    </div>
                </div>
            </div>

            <header className="sticky top-0 z-50 bg-white shadow-sm">
                {/* Main row */}
                <div className="site-container flex items-center justify-between gap-6 py-3">
                    <Link to="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
                        <img src={logo} alt="Swoo Tech Mart" className="h-10 w-auto" />
                    </Link>

                    {/* Search (desktop) */}
                    <div className="hidden max-w-2xl flex-1 md:flex">
                        <SearchField
                            query={query}
                            onQueryChange={setQuery}
                            onSubmit={handleSearch}
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex shrink-0 items-center gap-1">
                        <ActionLink
                            to="/login"
                            label="Account"
                            icon={UserRound}
                            className="hidden md:flex"
                        />
                        <ActionLink
                            to="/wishlist"
                            label="Wishlist"
                            icon={Heart}
                            count={wishlistCount}
                            className="hidden md:flex"
                        />
                        <ActionLink
                            to="/cart"
                            label="Cart"
                            icon={ShoppingCart}
                            count={cartCount}
                        />

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setMenuOpen((open) => !open)}
                            className="rounded-full p-2 text-primary transition hover:bg-primary-tint md:hidden"
                            aria-label="Toggle menu"
                            aria-expanded={menuOpen}
                        >
                            {menuOpen ? <X size={25} /> : <Menu size={25} />}
                        </button>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="border-t border-slate-100">
                    {/* Desktop */}
                    <div className="site-container hidden gap-8 py-3 md:flex">
                        {navLinks.map((link) => {
                            const active = isActive(link.path);
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`relative text-base font-medium transition after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-accent after:transition-all hover:text-primary hover:after:w-full ${
                                        active
                                            ? "text-primary after:w-full"
                                            : "text-slate-800 after:w-0"
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Mobile */}
                    {menuOpen && (
                        <div className="site-container flex flex-col gap-4 py-5 md:hidden">
                            <SearchField
                                query={query}
                                onQueryChange={setQuery}
                                onSubmit={handleSearch}
                            />

                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setMenuOpen(false)}
                                    className={`text-lg font-medium transition hover:text-primary ${
                                        isActive(link.path)
                                            ? "text-primary"
                                            : "text-slate-800"
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <div className="flex gap-6 border-t border-slate-100 pt-4">
                                <Link
                                    to="/login"
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center gap-2 font-medium text-primary"
                                >
                                    <UserRound size={20} /> Account
                                </Link>
                                <Link
                                    to="/wishlist"
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center gap-2 font-medium text-primary"
                                >
                                    <Heart size={20} /> Wishlist
                                </Link>
                            </div>
                        </div>
                    )}
                </nav>
            </header>
        </>
    );
};

export default Header;