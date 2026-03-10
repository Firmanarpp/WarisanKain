import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Story from "./components/Story";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductList />
        <Story />
      </main>
      <Footer />
    </>
  );
}
