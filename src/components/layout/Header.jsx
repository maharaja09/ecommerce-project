import { useState } from "react";
import { Search, UserRound, Heart, ShoppingCart, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/Header/logo.svg";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/products" },
    { name: "Electronics", path: "/products?category=electronics" },
    { name: "Fashion", path: "/products?category=fashion" },
    { name: "About", path: "/about" },
];

const SearchField = ({ query, onQueryChange, onSubmit = "" }) => (
    <form
        onSubmit={onSubmit}
        role="search"
        className={`flex w-full items-center rounded-full border border-slate-200 bg-slate-50 px-4 transition focus-within:border-primary focus-within:ring-2 `}
    >
        <Search size={20} className="text-slate-400" />
        <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
            className="w-full bg-transparent px-3 py-3 text-sm outline-none"
        />
    </form>
);

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        const q = query.trim();
        if (!q) return;
        navigate(`/products?search=${encodeURIComponent(q)}`);
        setMenuOpen(false);
    };

    const iconBtn =
        "rounded-full p-2 text-primary transition hover:bg-primary-tint hover:text-primary-dark";

    return (
        <header className="sticky top-0 z-50 bg-white">
            {/* Top bar */}
            <div className="site-container flex max-w-7xl items-center justify-between gap-6 px-4 py-4">
                {/* Logo */}
                <Link to="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
                    <img src={logo} alt="Swoo Tech Mart" className="h-10 w-auto" />
                </Link>

                {/* Search (desktop) */}
                <div className="hidden max-w-xl flex-1 md:flex">
                    <SearchField />
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1">
                    <Link to="/login" aria-label="Account" className={`${iconBtn} hidden md:inline-flex`}>
                        <UserRound size={22} /> <span>Account</span>
                    </Link>
                    <Link to="/wishlist" aria-label="Wishlist" className={`${iconBtn} hidden md:inline-flex`}>
                        <Heart size={22} /> <span>Wishlist</span>
                    </Link>
                    <Link to="/cart" aria-label="Shopping cart" className={`${iconBtn} relative`}>
                    
                        <ShoppingCart size={22} />
                        <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-primary">
                            0
                        </span>
                    </Link>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setMenuOpen((open) => !open)}
                        className={`${iconBtn} md:hidden`}
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? <X size={25} /> : <Menu size={25} />}
                    </button>
                </div>
            </div>

            {/* Navigation */}
            <nav className="mb-5">
                {/* Desktop */}
                <div className="site-container hidden max-w-7xl gap-8 px-4 py-3 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="relative text-lg font-medium text-slate-900 transition hover:text-primary
                                after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:transition-all"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile */}
                {menuOpen && (
                    <div className="flex flex-col gap-4 border-t border-slate-100 px-5 py-5 md:hidden">
                        <SearchField query={query} onQueryChange={setQuery} onSubmit={handleSearch} />
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setMenuOpen(false)}
                                className="text-lg font-medium text-slate-900 hover:text-primary"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex gap-3 border-t border-slate-100 pt-4">
                            <Link to="/login" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 font-medium text-primary">
                                <UserRound size={20} /> Account
                            </Link>
                            <Link to="/wishlist" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 font-medium text-primary">
                                <Heart size={20} /> Wishlist
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;