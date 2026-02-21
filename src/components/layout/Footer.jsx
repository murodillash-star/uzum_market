export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200 mt-12 py-12 text-sm text-gray-500">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h4 className="font-bold text-dark mb-4 text-base">О нас</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-primary transition-colors">Вакансии</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Условия использования</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Политика конфиденциальности</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-dark mb-4 text-base">Пользователям</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-primary transition-colors">Свяжитесь с нами</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Как заказать</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Возврат товара</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-dark mb-4 text-base">Партнерам</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-primary transition-colors">Продавайте на XO‘Z TAVAR</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Водителям</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-dark mb-4 text-base">Мы в соцсетях</h4>
                    <div className="flex gap-4">
                        <a href="#" className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">IG</a>
                        <a href="#" className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">TG</a>
                        <a href="#" className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">FB</a>
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-100 text-center">
                <p>&copy; 2026 XO‘Z TAVAR. Все права защищены.</p>
            </div>
        </footer>
    );
}
