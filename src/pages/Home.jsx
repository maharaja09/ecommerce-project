import Header from "../components/layout/Header";
import Hero from "../components/layout/Hero";
import Footer from "../components/layout/Footer";
import CategorySection from "../components/products/CategorySection";
import FeaturedProducts from "../components/products/FeaturedProducts";
import TrendingProducts from "../components/products/TrendingProducts";

const Home = () => {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <CategorySection />
                <FeaturedProducts />
                <TrendingProducts />
            </main>
            <Footer />
        </>
    );
}

export default Home;