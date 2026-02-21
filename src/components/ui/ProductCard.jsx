import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { Heart, ShoppingCart, Star, Plus, BarChart2, Truck } from "lucide-react";

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const { toggleFavorite, isFavorite } = useFavorites();

    const isFav = isFavorite(product.id);

    // Mock data for display
    const hasDiscount = product.id % 2 === 0;
    const isNew = product.id % 5 === 0;
    const discountPercent = hasDiscount ? 15 : 0;
    const oldPrice = hasDiscount ? product.price * 1.15 : null;
    const rating = (Math.random() * (5 - 4) + 4).toFixed(1);
    const reviews = Math.floor(Math.random() * 500) + 10;
    const monthlyPayment = Math.floor(product.price / 12 * 1.4).toLocaleString();

    return (
        <div className="bg-white rounded-2xl overflow-hidden hover:shadow-hover transition-all duration-300 group relative flex flex-col h-full border border-transparent hover:border-gray-100">
            {/* Image Container */}
            <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden mix-blend-multiply">
                <Link to={`/product/${product.id}`} className="block w-full h-full">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                    />
                </Link>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1">
                    {hasDiscount && (
                        <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-md">
                            -{discountPercent}%
                        </span>
                    )}
                    {product.id % 3 === 0 && (
                        <span className="bg-yellow-400 text-dark text-[10px] font-bold px-2 py-1 rounded-md">
                            Хит продаж
                        </span>
                    )}
                    {isNew && (
                        <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-md">
                            Новинка
                        </span>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            toggleFavorite(product);
                        }}
                        className={`p-2 rounded-full bg-white/90 backdrop-blur-sm transition-colors shadow-sm ${isFav ? 'text-red-500' : 'text-gray-600 hover:text-red-500 hover:bg-white'}`}
                        title="В избранное"
                    >
                        <Heart size={18} fill={isFav ? "currentColor" : "none"} />
                    </button>
                    <button className="p-2 rounded-full bg-white/90 backdrop-blur-sm text-gray-600 hover:text-primary hover:bg-white transition-colors shadow-sm" title="Сравнить">
                        <BarChart2 size={18} />
                    </button>
                </div>

                {/* Quick Add Button (Mobile/Hover) */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        addToCart(product);
                    }}
                    className="absolute bottom-3 right-3 w-10 h-10 bg-primary/90 text-white rounded-full flex items-center justify-center shadow-lg translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary"
                    title="В корзину"
                >
                    <Plus size={24} />
                </button>
            </div>

            {/* Content */}
            <div className="p-3 flex flex-col flex-1">
                <Link to={`/product/${product.id}`} className="text-[13px] leading-snug text-dark font-medium line-clamp-2 hover:text-primary transition-colors mb-2 min-h-[40px]">
                    {product.name}
                </Link>

                {/* Rating & Reviews */}
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1">
                        <Star size={12} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-xs text-gray-500 font-medium">{rating} ({reviews})</span>
                    </div>
                </div>

                {/* Delivery Indicator */}
                <div className="flex items-center gap-1 mb-3 text-[10px] text-gray-500 bg-gray-100 w-fit px-1.5 py-0.5 rounded">
                    <Truck size={10} />
                    <span>Завтра</span>
                </div>

                {/* Price Section */}
                <div className="mt-auto">
                    {hasDiscount && (
                        <div className="text-xs text-gray-400 line-through mb-0.5 font-medium">
                            {oldPrice.toLocaleString()} сум
                        </div>
                    )}
                    <div className="flex items-end justify-between mb-2">
                        <div className="text-base font-bold text-dark leading-tight">
                            {product.price.toLocaleString()} <span className="text-xs font-normal text-gray-500">сум</span>
                        </div>
                    </div>

                    {/* Installment Badge */}
                    <div className="bg-yellow-50 text-[10px] font-medium text-yellow-700 w-full px-2 py-1 rounded flex border border-yellow-100 items-center justify-center mb-3">
                        от {monthlyPayment} сум/мес
                    </div>

                    {/* Visible Add to Cart Button */}
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                        }}
                        className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all rounded-xl font-bold text-sm group/btn"
                    >
                        <ShoppingCart size={16} />
                        В корзину
                    </button>
                </div>
            </div>
        </div>
    );
}
