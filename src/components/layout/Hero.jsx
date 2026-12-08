import { ArrowRight } from "lucide-react";
import heroBanner from "../../assets/Hero/heroBanner.jpg";
import { Link } from "react-router-dom";

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary-dark">
            {/* soft decorative glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

            <div className="relative site-container grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
                <div>
                    <span className="mb-5 inline-block rounded-full bg-accent px-4 py-2 text-sm font-bold text-primary">
                        New Season Arrivals
                    </span>

                    <h1 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">
                        Discover Your
                        <span className="text-accent"> Everyday </span>
                        Essentials.
                    </h1>

                    <p className="mt-6 max-w-lg text-xl leading-7 text-primary-light">
                        Explore our curated collection of must-have items that blend style and functionality. From fashion to home essentials, find everything you need to elevate your daily life.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link to="/products"
                            className="inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-xl font-bold text-primary transition hover:bg-accent-hover">
                            Shop Now
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>

                {/* Image card with yellow offset block behind it */}
                <div className="relative">
                    <div className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-accent" />
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-4 border-white shadow-2xl md:aspect-square lg:aspect-[5/4]">
                        <img
                            src={heroBanner}
                            alt="Online shopping banner"
                            className="absolute inset-0 h-full w-full scale-110 object-cover object-center"/>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;