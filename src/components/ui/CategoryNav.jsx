import { useEffect, useState } from "react";
import { Smartphone, Home, Shirt, Watch, Sparkles, Coffee, Laptop, Book, Gift, Car, Grid } from "lucide-react";
import { categoryService } from "../../api/services";

// Fallback icons map since API doesn't provide icons
const iconMap = {
    'electronics': Smartphone,
    'appliances': Home,
    'clothing': Shirt,
    'default': Grid
};

export default function CategoryNav() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await categoryService.getAll();
                if (data.length > 0) {
                    // Map API categories to UI format (adding icons)
                    const mapped = data.map(c => ({
                        id: c.id,
                        label: c.name,
                        icon: iconMap[c.slug] || iconMap['default']
                    }));
                    setCategories(mapped);
                } else {
                    // Fallback for demo if API is empty
                    setCategories([
                        { id: 'electronics', label: 'Электроника', icon: Smartphone },
                        { id: 'appliances', label: 'Бытовая техника', icon: Home },
                        { id: 'clothing', label: 'Одежда', icon: Shirt },
                        { id: 'accessories', label: 'Аксессуары', icon: Watch },
                        { id: 'beauty', label: 'Красота', icon: Sparkles },
                        { id: 'grocery', label: 'Продукты', icon: Coffee },
                        { id: 'computers', label: 'Компьютеры', icon: Laptop },
                        { id: 'books', label: 'Книги', icon: Book },
                        { id: 'home', label: 'Дом', icon: Gift },
                        { id: 'auto', label: 'Автотовары', icon: Car },
                    ]);
                }
            } catch (error) {
                console.error("Failed to fetch categories", error);
            }
        };
        fetchCategories();
    }, []);

    return (
        <div className="container mx-auto px-4 mt-8">
            <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 scroll-smooth snap-x">
                {categories.map((cat, idx) => {
                    const Icon = cat.icon;
                    return (
                        <button
                            key={cat.id}
                            className="flex flex-col items-center gap-2 min-w-[80px] group cursor-pointer snap-start"
                        >
                            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl flex items-center justify-center shadow-soft group-hover:shadow-hover group-hover:-translate-y-1 transition-all duration-300 border border-transparent group-hover:border-primary/10">
                                <Icon size={28} strokeWidth={1.5} className="text-dark group-hover:text-primary transition-colors" />
                            </div>
                            <span className="text-xs md:text-sm font-medium text-dark/80 group-hover:text-primary transition-colors text-center leading-tight">
                                {cat.label}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
