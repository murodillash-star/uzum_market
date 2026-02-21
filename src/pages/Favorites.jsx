import { useFavorites } from "../context/FavoritesContext";
import ProductCard from "../components/ui/ProductCard";
import { Link } from "react-router-dom";
import { Heart, Home } from "lucide-react";

export default function Favorites() {
    const { favorites } = useFavorites();

    return (
        <div className="min-h-screen bg-secondary pb-20 pt-8">
            <div className="container mx-auto px-4">
                <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-red-100 text-red-600 rounded-2xl">
                        <Heart size={28} fill="currentColor" />
                    </div>
                    <h1 className="text-3xl font-bold text-dark tracking-tight">Избранное</h1>
                </div>

                {favorites.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                        {favorites.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-3xl p-12 text-center max-w-lg mx-auto border border-gray-100 shadow-soft">
                        <div className="w-20 h-20 bg-gray-50 flex items-center justify-center rounded-full mx-auto mb-6 text-gray-300">
                            <Heart size={40} />
                        </div>
                        <h2 className="text-2xl font-bold text-dark mb-3">Ой, пусто!</h2>
                        <p className="text-gray-500 mb-8 leading-relaxed">
                            Вы еще не добавили ни одного товара в избранное. Начните с главной страницы, чтобы найти что-то интересное.
                        </p>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-hover transition-all shadow-lg active:scale-95"
                        >
                            <Home size={20} />
                            На главную
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
