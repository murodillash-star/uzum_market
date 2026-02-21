
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { productService } from "../api/services";
import { useCart } from "../context/CartContext";
import { Star, Truck, ShieldCheck, Heart, ShoppingCart } from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productService.getById(id);
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-secondary">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
    </div>
  );

  if (!product) return <div className="min-h-screen flex items-center justify-center">Товар не найден</div>;

  return (
    <div className="bg-secondary min-h-screen py-8">
      <div className="container mx-auto px-4 bg-white rounded-2xl shadow-sm p-6 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

          {/* Left: Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 relative group">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-contain mix-blend-multiply p-6"
              />
              <button className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg text-gray-400 hover:text-red-500 transition-colors">
                <Heart />
              </button>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {product.images.map((img, i) => (
                <button key={i} className="w-20 h-20 border border-gray-200 rounded-xl p-1 hover:border-primary transition-all bg-gray-50">
                  <img src={img} className="w-full h-full object-contain mix-blend-multiply" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-dark mb-3 leading-tight">{product.name}</h1>

            <div className="flex items-center gap-4 mb-6 text-sm">
              <div className="flex items-center text-yellow-500 gap-1">
                <Star size={16} fill="currentColor" />
                <span className="font-bold text-dark">{product.rating}</span>
              </div>
              <span className="text-gray-300">|</span>
              <span className="text-gray-500">{product.reviews} отзывов</span>
              <span className="text-gray-300">|</span>
              <span className="text-green-600 font-medium flex items-center gap-1">
                <ShieldCheck size={16} /> В наличии
              </span>
            </div>

            <div className="flex items-end gap-4 mb-8">
              <span className="text-4xl font-bold text-dark">{product.price.toLocaleString()} сум</span>
              {/* <span className="text-xl text-gray-400 line-through mb-1">{(product.price * 1.2).toLocaleString()} сум</span> */}
            </div>

            <div className="mb-8 p-5 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-sm text-gray-500 mb-2">Рассрочка:</p>
              <div className="flex items-center gap-3">
                <span className="bg-yellow-400 text-dark px-3 py-1.5 rounded-lg text-sm font-bold">
                  {Math.floor(product.price / 12 * 1.5).toLocaleString()} сум
                </span>
                <span className="text-sm text-gray-500">x 12 месяцев</span>
              </div>
            </div>

            <div className="flex gap-4 mb-8">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-primary/30 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} />
                В корзину
              </button>
              <button className="px-8 py-4 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary/5 transition-colors">
                Купить сейчас
              </button>
            </div>

            <div className="space-y-4 text-sm text-dark border-t border-gray-100 pt-6">
              <div className="flex gap-3 items-start">
                <div className="p-2 bg-gray-100 rounded-lg text-gray-500">
                  <Truck size={20} />
                </div>
                <div>
                  <p className="font-bold mb-1">Бесплатная доставка</p>
                  <p className="text-gray-500">Курьером в течение 1 дня</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="p-2 bg-gray-100 rounded-lg text-gray-500">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="font-bold mb-1">Простой возврат</p>
                  <p className="text-gray-500">Вернем деньги, если товар не подойдет</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-bold mb-2 text-lg">Описание</h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
