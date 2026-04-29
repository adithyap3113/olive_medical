import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Sections from "./components/Sections";
import Footer from "./components/Footer";

export default function App() {
    return (
        <div className="min-h-screen bg-white font-sans antialiased">
            <Navbar />
            <main>
                <Hero />
                <Sections />
            </main>
            <Footer />
        </div>
    );
}
