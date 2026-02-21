import { useNavigate } from "react-router-dom";
import { Search, ShoppingCart, Heart, User, Menu, X, Package, ChevronRight } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { useState, useEffect, useRef } from "react";
import { productService, categoryService } from "../../api/services";

export default function Header() {
    const { cart } = useCart();
    const { favorites } = useFavorites();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    // Live search state
    const [searchResults, setSearchResults] = useState([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const searchRef = useRef(null);
    const debounceRef = useRef(null);

    // Catalog dropdown state
    const [showCatalog, setShowCatalog] = useState(false);
    const [categories, setCategories] = useState([]);
    const [catalogLoading, setCatalogLoading] = useState(false);
    const catalogRef = useRef(null);

    // Close dropdowns on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setShowResults(false);
            }
            if (catalogRef.current && !catalogRef.current.contains(e.target)) {
                setShowCatalog(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Debounced live search
    useEffect(() => {
        if (debounceRef.current) clearTimeout(debounceRef.current);

        if (searchTerm.trim().length < 2) {
            setSearchResults([]);
            setShowResults(false);
            return;
        }

        debounceRef.current = setTimeout(async () => {
            setSearchLoading(true);
            try {
                const data = await productService.getAll({ search: searchTerm });
                setSearchResults(data.slice(0, 8));
                setShowResults(true);
            } catch (err) {
                console.error("Search error:", err);
            } finally {
                setSearchLoading(false);
            }
        }, 300);

        return () => {
            if (debounceRef.current) clearTimeout(debounceRef.current);
        };
    }, [searchTerm]);

    // Fetch categories for catalog
    const handleCatalogClick = async () => {
        setShowCatalog(prev => !prev);
        if (categories.length === 0) {
            setCatalogLoading(true);
            try {
                const data = await categoryService.getAll();
                setCategories(data);
            } catch (err) {
                console.error("Categories error:", err);
            } finally {
                setCatalogLoading(false);
            }
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/?search=${encodeURIComponent(searchTerm)}`);
            setIsSearchOpen(false);
            setShowResults(false);
        }
    };

    const handleResultClick = (productId) => {
        navigate(`/product/${productId}`);
        setShowResults(false);
        setSearchTerm("");
        setIsSearchOpen(false);
    };

    const handleCategoryClick = (categoryId) => {
        navigate(`/?category=${categoryId}`);
        setShowCatalog(false);
    };

    return (
        <header className="sticky top-0 z-50 bg-white shadow-soft">
            <div className="container mx-auto px-4 h-20 flex items-center gap-4 md:gap-6 justify-between relative">
                {/* Logo */}
                <div
                    onClick={() => navigate("/")}
                    className={`flex items-center cursor-pointer min-w-fit ${isSearchOpen ? 'hidden md:flex' : 'flex'}`}
                >
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mr-3">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
                            <path d="M21 16V8C20.9996 7.64927 20.9044 7.30481 20.7231 6.99231C20.5418 6.67981 20.28 6.40907 19.962 6.205L12.962 2.205C12.668 2.03683 12.336 1.94824 12 1.94824C11.664 1.94824 11.332 2.03683 11.038 2.205L4.038 6.205C3.71997 6.40907 3.45819 6.67981 3.27688 6.99231C3.09556 7.30481 3.00036 7.64927 3 8V16C3.00036 16.3507 3.09556 16.6952 3.27688 17.0077C3.45819 17.3202 3.71997 17.5909 4.038 17.795L11.038 21.795C11.332 21.9632 11.664 22.0518 12 22.0518C12.336 22.0518 12.668 21.9632 12.962 21.795L19.962 17.795C20.28 17.5909 20.5418 17.3202 20.7231 17.0077C20.9044 16.6952 20.9996 16.3507 21 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M3.27002 6.96002L12 12.01L20.73 6.96002" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12 22.08V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <span className="text-2xl font-bold text-dark tracking-tight hidden sm:block uppercase">XO'Z TAVAR</span>
                </div>

                {/* Catalog Button (Desktop) */}
                <div className="relative hidden lg:block" ref={catalogRef}>
                    <button
                        onClick={handleCatalogClick}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold active:scale-95 transition-all ${showCatalog ? 'bg-primary text-white' : 'bg-primary/10 text-primary hover:bg-primary/20'}`}
                    >
                        {showCatalog ? <X size={20} /> : <Menu size={20} />}
                        Katalog
                    </button>

                    {/* Catalog Dropdown */}
                    {showCatalog && (
                        <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                            {catalogLoading ? (
                                <div className="p-4 text-center text-gray-400 text-sm">Yuklanmoqda...</div>
                            ) : categories.length === 0 ? (
                                <div className="p-4 text-center text-gray-400 text-sm">Kategoriyalar topilmadi</div>
                            ) : (
                                categories.map(cat => (
                                    <button
                                        key={cat.id}
                                        onClick={() => handleCategoryClick(cat.id)}
                                        className="w-full flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors text-left"
                                    >
                                        <span className="text-sm font-medium text-dark">{cat.name}</span>
                                        <ChevronRight size={16} className="text-gray-300" />
                                    </button>
                                ))
                            )}
                        </div>
                    )}
                </div>

                {/* Search Bar */}
                <div ref={searchRef} className={`flex-1 max-w-2xl relative ${isSearchOpen ? 'flex absolute inset-x-4 z-50' : 'hidden md:flex'}`}>
                    <form onSubmit={handleSearch} className="w-full relative">
                        <input
                            type="text"
                            placeholder="Mahsulotlarni qidirish..."
                            className="w-full h-[46px] pl-5 pr-12 bg-gray-100 rounded-xl border border-transparent focus:bg-white focus:border-primary/30 focus:ring-4 focus:ring-primary/10 transition-all outline-none text-sm placeholder:text-gray-400 shadow-sm md:shadow-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onFocus={() => { if (searchResults.length > 0) setShowResults(true); }}
                            autoFocus={isSearchOpen}
                        />
                        {isSearchOpen ? (
                            <button
                                type="button"
                                onClick={() => { setIsSearchOpen(false); setShowResults(false); }}
                                className="absolute right-2 top-1.5 h-8 w-10 flex items-center justify-center bg-gray-200 rounded-lg text-gray-500 hover:text-red-500 hover:bg-red-50 transition-colors"
                            >
                                <X size={18} />
                            </button>
                        ) : (
                            <button
                                type="submit"
                                className="absolute right-2 top-1.5 h-8 w-10 flex items-center justify-center bg-gray-200 rounded-lg text-gray-500 hover:text-primary hover:bg-primary/10 transition-colors"
                            >
                                <Search size={18} />
                            </button>
                        )}
                    </form>

                    {/* Search Results Dropdown */}
                    {showResults && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                            {searchLoading ? (
                                <div className="p-4 text-center text-gray-400 text-sm">Qidirilmoqda...</div>
                            ) : searchResults.length === 0 ? (
                                <div className="p-4 text-center text-gray-400 text-sm">Hech narsa topilmadi</div>
                            ) : (
                                <div className="max-h-[400px] overflow-y-auto">
                                    {searchResults.map(product => (
                                        <button
                                            key={product.id}
                                            onClick={() => handleResultClick(product.id)}
                                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-50 last:border-0"
                                        >
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-10 h-10 rounded-lg object-cover bg-gray-100 flex-shrink-0"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-dark truncate">{product.name}</p>
                                                <p className="text-xs text-primary font-bold">{product.price.toLocaleString()} so'm</p>
                                            </div>
                                            <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Mobile Search Icon */}
                {!isSearchOpen && (
                    <button
                        onClick={() => setIsSearchOpen(true)}
                        className="md:hidden p-2 text-dark hover:bg-gray-100 rounded-lg"
                    >
                        <Search size={24} />
                    </button>
                )}

                {/* Actions */}
                <div className={`flex items-center gap-2 sm:gap-4 md:gap-6 ${isSearchOpen ? 'hidden md:flex' : 'flex'}`}>
                    <button onClick={() => navigate("/login")} className="flex flex-col items-center gap-1 p-2 hover:bg-gray-100/80 rounded-xl transition-all group">
                        <User size={22} className="text-dark group-hover:text-primary transition-colors" />
                        <span className="text-[11px] font-bold text-dark group-hover:text-primary hidden lg:block">Profil</span>
                    </button>

                    <button onClick={() => navigate("/orders")} className="flex flex-col items-center gap-1 p-2 hover:bg-gray-100/80 rounded-xl transition-all group">
                        <Package size={22} className="text-dark group-hover:text-primary transition-colors" />
                        <span className="text-[11px] font-bold text-dark group-hover:text-primary hidden lg:block">Buyurtmalarim</span>
                    </button>

                    <button
                        onClick={() => navigate("/favorites")}
                        className="flex flex-col items-center gap-1 p-2 hover:bg-gray-100/80 rounded-xl transition-all group relative"
                    >
                        <div className="relative">
                            <Heart size={22} className="text-dark group-hover:text-primary transition-colors" />
                            {favorites.length > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[10px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded-full border-2 border-white">
                                    {favorites.length}
                                </span>
                            )}
                        </div>
                        <span className="text-[11px] font-bold text-dark group-hover:text-primary hidden lg:block">Sevimlilar</span>
                    </button>

                    <button onClick={() => navigate("/cart")} className="flex flex-col items-center gap-1 p-2 hover:bg-gray-100/80 rounded-xl transition-all group relative">
                        <div className="relative">
                            <ShoppingCart size={22} className="text-dark group-hover:text-primary transition-colors" />
                            {cart.length > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[10px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded-full border-2 border-white">
                                    {cart.length}
                                </span>
                            )}
                        </div>
                        <span className="text-[11px] font-bold text-dark group-hover:text-primary hidden lg:block">Savat</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
