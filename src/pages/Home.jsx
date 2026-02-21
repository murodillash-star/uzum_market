import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Hero from "../components/ui/Hero";
import CategoryNav from "../components/ui/CategoryNav";
import ProductCard from "../components/ui/ProductCard";
import { productService } from "../api/services";
import { ChevronRight, Clock } from "lucide-react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search");
  const categoryId = searchParams.get("category");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (searchQuery) params.search = searchQuery;
        if (categoryId) params.category = categoryId;
        const data = await productService.getAll(params);
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchQuery, categoryId]);

  return (
    <div className="min-h-screen bg-secondary pb-20">
      <Hero />

      <CategoryNav />

      {/* Flash Sale Banner (Placeholder) */}
      <div className="container mx-auto px-4 mb-8">
        <div className="bg-primary/5 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between border border-primary/10 gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-full">
              <Clock size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-dark">Распродажа 24 часа</h3>
              <p className="text-sm text-gray-500">Успейте купить по лучшей цене</p>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="bg-white px-3 py-2 rounded-lg font-mono font-bold text-dark shadow-sm">05</div>
            <span className="py-2 font-bold text-primary">:</span>
            <div className="bg-white px-3 py-2 rounded-lg font-mono font-bold text-dark shadow-sm">42</div>
            <span className="py-2 font-bold text-primary">:</span>
            <div className="bg-white px-3 py-2 rounded-lg font-mono font-bold text-dark shadow-sm">18</div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 space-y-12">
        {/* Popular Products */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-dark tracking-tight">Хиты продаж</h2>
            <a href="#" className="text-primary font-medium hover:text-primary-hover flex items-center gap-1 text-sm">
              Смотреть все <ChevronRight size={16} />
            </a>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="bg-gray-200 h-80 rounded-2xl animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {products.slice(0, 6).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>

        {/* New Arrivals */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-dark tracking-tight">Новинки</h2>
            <a href="#" className="text-primary font-medium hover:text-primary-hover flex items-center gap-1 text-sm">
              Смотреть все <ChevronRight size={16} />
            </a>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="bg-gray-200 h-80 rounded-2xl animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
