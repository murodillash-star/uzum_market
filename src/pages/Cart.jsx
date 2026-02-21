// import { useCart } from "../context/CartContext";

// export default function Cart() {
//   const { cart, removeFromCart, total } = useCart();

//   return (
//     <div className="p-6">
//       {cart.map(item => (
//         <div key={item.id} className="flex justify-between border-b py-2">
//           <span>{item.name} x {item.qty}</span>
//           <button onClick={() => removeFromCart(item.id)}>❌</button>
//         </div>
//       ))}
//       <h2 className="mt-4 font-bold">Total: {total} so'm</h2>
//     </div>
//   );
// }
import { useCart } from "../context/CartContext";
import { Trash2, Minus, Plus, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, changeQty, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-4">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-gray-400">
          <ShoppingCart size={40} />
        </div>
        <h2 className="text-2xl font-bold text-dark mb-2">Корзина пуста</h2>
        <p className="text-gray-500 mb-8 max-w-sm">
          Посмотрите предложения на главной странице или воспользуйтесь поиском, чтобы найти то, что вам нужно.
        </p>
        <Link to="/" className="bg-primary text-white font-bold py-3 px-8 rounded-xl hover:bg-primary-hover transition-all">
          Перейти на главную
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold text-dark mb-6">Корзина ({cart.length})</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1 bg-white rounded-2xl shadow-sm overflow-hidden">
            {cart.map(item => (
              <div key={item.id} className="p-4 sm:p-6 border-b border-gray-100 last:border-0 flex gap-4 sm:gap-6 items-start sm:items-center">
                {/* Checkbox (Mock) */}
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary mt-2 sm:mt-0" defaultChecked />

                {/* Image */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-50 rounded-lg flex-shrink-0 flex items-center justify-center">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply p-2" />
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-medium text-dark line-clamp-2 text-sm sm:text-base mb-1">{item.name}</h3>
                    <p className="text-xs text-gray-500">Продавец: XO‘Z TAVAR</p>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-col sm:items-end gap-3 sm:gap-1">
                    <div className="font-bold text-dark whitespace-nowrap">
                      {(item.price * item.quantity).toLocaleString()} сум
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-gray-200 rounded-lg h-9">
                        <button
                          onClick={() => changeQty(item.id, item.quantity - 1)}
                          className="w-9 h-full flex items-center justify-center text-gray-500 hover:text-dark disabled:opacity-50"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={16} />
                        </button>
                        <input
                          type="text"
                          readOnly
                          value={item.quantity}
                          className="w-10 text-center text-sm font-bold text-dark outline-none"
                        />
                        <button
                          onClick={() => changeQty(item.id, item.quantity + 1)}
                          className="w-9 h-full flex items-center justify-center text-gray-500 hover:text-dark"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2"
                        title="Удалить"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Sidebar */}
          <div className="w-full lg:w-96">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h3 className="font-bold text-lg text-dark mb-4">Ваш заказ</h3>

              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Товары ({cart.length}):</span>
                  <span>{totalPrice.toLocaleString()} сум</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Доставка:</span>
                  <span className="text-green-600">Бесплатно</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 mb-6">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-dark">Итого:</span>
                  <div>
                    <span className="block text-xl font-bold text-dark text-right">{totalPrice.toLocaleString()} сум</span>
                    <span className="text-xs text-green-600 text-right block">Вы экономите: 50 000 сум</span>
                  </div>
                </div>
              </div>

              <Link to="/checkout" className="block w-full">
                <button className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-primary/30 transition-all active:scale-95">
                  Перейти к оформлению
                </button>
              </Link>

              <p className="text-xs text-gray-400 mt-4 text-center leading-tight">
                Нажимая кнопку «Перейти к оформлению», я даю согласие на обработку моих персональных данных.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
