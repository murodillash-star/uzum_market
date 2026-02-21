export default function Hero() {
    return (
        <div className="container mx-auto px-4 mt-6">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-card bg-gradient-to-r from-[#7000FF] via-[#8B24FF] to-[#A457FF]">
                <div className="flex flex-col md:flex-row items-center justify-between h-auto md:h-[420px] p-8 md:p-12 lg:p-16">

                    {/* Text Content */}
                    <div className="text-white z-10 max-w-xl text-center md:text-left">
                        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm font-semibold mb-6 border border-white/10">
                            Летняя распродажа 2026
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight">
                            Умная техника для <br /> лучшей жизни
                        </h1>
                        <p className="text-lg text-white/90 mb-8 max-w-md mx-auto md:mx-0 font-medium">
                            Откройте для себя новейшие гаджеты и бытовую технику со скидкой до 50% на этой неделе.
                        </p>
                        <button className="bg-white text-primary font-bold py-3.5 px-8 rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all active:scale-95 text-lg">
                            Купить сейчас
                        </button>
                    </div>

                    {/* Image / Decoration */}
                    <div className="relative mt-8 md:mt-0 w-full md:w-1/2 h-64 md:h-full flex items-center justify-center">
                        {/* Abstract Background Circles */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-white/10 rounded-full blur-3xl"></div>

                        <img
                            src="https://images.unsplash.com/photo-1593642702749-b7d2a804fbcf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Tech Banner"
                            className="relative z-10 object-contain max-h-full drop-shadow-2xl hover:scale-105 transition-transform duration-500 rounded-xl transform rotate-[-5deg]"
                        />
                        <div className="absolute -bottom-6 -right-6 z-20 bg-white p-4 rounded-xl shadow-xl animate-bounce hidden lg:block">
                            <span className="block text-2xl font-bold text-dark">-50%</span>
                            <span className="text-xs text-gray-500 font-medium">на избранное</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
