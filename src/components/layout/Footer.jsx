import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";

const quickLink = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/products" },
    { name: "Electronics", path: "/products?category=electronics" },
    { name: "Fashion", path: "/products?category=fashion" },
    { name: "About", path: "/about" },
];

const customerLink = [
    { name: "My Account", path: "/login" },
    { name: "My Orders", path: "/orders" },
    { name: "Wishlist", path: "/wishlist" },
    { name: "Shopping Cart", path: "/cart" },
    { name: "FAQs", path: "/faq" },
];

const socialLinks = [
    { name: "Facebook", icon: FaFacebookF, url: "#" },
    { name: "Instagram", icon: FaInstagram, url: "#" },
    { name: "X (Twitter)", icon: FaXTwitter, url: "#" },
    { name: "YouTube", icon: FaYoutube, url: "#" },
];
const linkClass =
    "inline-block text-sm text-white/75 transition hover:translate-x-1 hover:text-accent";

const Footer = () => {
    return (
        <footer className="bg-gradient-to-b from-primary to-primary-dark text-white">
            <div className="site-container py-14 md:py-16">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="inline-block">
                            <h2 className="text-3xl font-extrabold tracking-tight">SWOO</h2>
                            <p className="text-sm tracking-[0.25em] text-white/80">TECH MART</p>
                        </Link>

                        <p className="mt-5 max-w-xs text-sm leading-7 text-white/75">
                            Discover quality products at amazing prices. Shop your everyday
                            essentials with convenience, reliability and style.
                        </p>

                        <div className="mt-6 flex items-center gap-3">
                            {socialLinks.map(({ name, icon: Icon, url }) => (
                                <a
                                    key={name}
                                    href={url}
                                    aria-label={name}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition hover:border-accent hover:bg-accent hover:text-primary"
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-6 text-lg font-bold">
                            Quick Links
                            <span className="mt-2 block h-0.5 w-8 bg-accent" />
                        </h3>
                        <ul className="space-y-4">
                            {quickLink.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className={linkClass}>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="mb-6 text-lg font-bold">
                            Customer Service
                            <span className="mt-2 block h-0.5 w-8 bg-accent" />
                        </h3>
                        <ul className="space-y-4">
                            {customerLink.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className={linkClass}>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter + Contact */}
                    <div>
                        <h3 className="mb-6 text-lg font-bold">
                            Stay Connected
                            <span className="mt-2 block h-0.5 w-8 bg-accent" />
                        </h3>

                        <p className="mb-5 text-sm leading-6 text-white/75">
                            Subscribe to our newsletter and get the latest updates, offers and
                            exclusive deals.
                        </p>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                alert("Newsletter subscription is a demo for now!");
                            }}
                            className="flex overflow-hidden rounded-full bg-white p-1 focus-within:ring-2 focus-within:ring-accent"
                        >
                            <input
                                type="email"
                                placeholder="Enter your email"
                                aria-label="Email address"
                                required
                                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-slate-900 outline-none"
                            />
                            <button
                                type="submit"
                                aria-label="Subscribe"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary transition hover:bg-accent-hover"
                            >
                                <ArrowRight size={20} />
                            </button>
                        </form>

                        <div className="mt-6 space-y-3 text-sm text-white/75">
                            <div className="flex items-center gap-3">
                                <Mail size={17} className="shrink-0 text-accent" />
                                <span className="break-all">support@swootechmart.com</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone size={17} className="shrink-0 text-accent" />
                                <span>+91 98765 43210</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <MapPin size={17} className="shrink-0 text-accent" />
                                <span>India</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="border-t border-white/20">
                <div className="site-container flex flex-col items-center justify-between gap-4 py-6 text-center md:flex-row">
                    <p className="text-sm text-white/70">
                        © {new Date().getFullYear()} SWOO TECH MART. All rights reserved.
                    </p>

                    <div className="flex flex-wrap justify-center gap-5 text-sm text-white/70">
                        <Link to="/privacy-policy" className="transition hover:text-accent">
                            Privacy Policy
                        </Link>
                        <Link to="/terms" className="transition hover:text-accent">
                            Terms &amp; Conditions
                        </Link>
                    </div>

                    <p className="text-sm font-medium text-accent">Happy Shopping!</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;