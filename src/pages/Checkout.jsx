import React, { useState, useEffect, useRef } from "react";
import { useCart } from "../context/CartContext";
import { ChevronLeft, MapPin, CreditCard, Truck, User, CheckCircle, X, Search } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icon issue with bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Component to handle map clicks
function LocationMarker({ position, setPosition, setAddress }) {
    useMapEvents({
        click(e) {
            const { lat, lng } = e.latlng;
            setPosition([lat, lng]);
            // Reverse geocode using Nominatim
            fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=uz`)
                .then(res => res.json())
                .then(data => {
                    if (data.display_name) {
                        setAddress(data.display_name);
                    }
                })
                .catch(() => { });
        },
    });

    return position ? <Marker position={position} /> : null;
}

export default function Checkout() {
    const { cart, totalPrice, clearCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [orderId, setOrderId] = useState(null);
    const [deliveryMethod, setDeliveryMethod] = useState("pickup"); // pickup | courier
    const [paymentMethod, setPaymentMethod] = useState("card"); // card | cash

    // Map state
    const [mapPosition, setMapPosition] = useState(null);
    const [mapCenter] = useState([41.2995, 69.2401]); // Tashkent center

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        address: "",
    });

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login?redirect=/checkout");
        }
    }, [navigate]);

    useEffect(() => {
        if (isSuccess) {
            const timer = setTimeout(() => {
                navigate("/orders");
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [isSuccess, navigate]);

    if (cart.length === 0 && !isSuccess) {
        navigate("/cart");
        return null;
    }

    // Phone number formatting for Uzbekistan
    const formatPhoneNumber = (value) => {
        const digits = value.replace(/\D/g, '');
        let core = digits;
        if (core.startsWith('998')) core = core.slice(3);
        let formatted = '+998';
        if (core.length > 0) formatted += ' ' + core.slice(0, 2);
        if (core.length > 2) formatted += ' ' + core.slice(2, 5);
        if (core.length > 5) formatted += '-' + core.slice(5, 7);
        if (core.length > 7) formatted += '-' + core.slice(7, 9);
        return formatted;
    };

    const handlePhoneChange = (e) => {
        const formatted = formatPhoneNumber(e.target.value);
        setFormData({ ...formData, phone: formatted });
    };

    const isValidPhone = (phone) => {
        return /^\+998 \d{2} \d{3}-\d{2}-\d{2}$/.test(phone);
    };

    const handleOrderSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Validate phone number
        if (!isValidPhone(formData.phone)) {
            alert("Iltimos, to'g'ri telefon raqam kiriting: +998 XX XXX-XX-XX");
            setLoading(false);
            return;
        }

        // Validate map selection for courier delivery
        if (deliveryMethod === "courier" && !mapPosition) {
            alert("Iltimos, xaritadan yetkazib berish manzilini tanlang!");
            setLoading(false);
            return;
        }

        try {
            const orderData = {
                items: cart.map(item => ({
                    product: item.id,
                    quantity: item.quantity
                })),
                delivery_type: deliveryMethod,
                payment_method: paymentMethod,
                delivery_latitude: deliveryMethod === "courier" && mapPosition ? mapPosition[0].toFixed(6) : null,
                delivery_longitude: deliveryMethod === "courier" && mapPosition ? mapPosition[1].toFixed(6) : null,
            };

            console.log("Sending order data:", orderData);

            const response = await api.post("orders/", orderData);

            if (response.status === 201 || response.status === 200) {
                setOrderId(response.data.id || response.data.pk);
                setIsSuccess(true);
                clearCart();
            }
        } catch (error) {
            console.error("Order error:", error);
            console.error("Response data:", error.response?.data);
            // 401 is handled globally by axios interceptor
            if (error.response?.status === 401) return;

            const errorData = error.response?.data;
            let errorMessage = "Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.";
            if (errorData) {
                if (typeof errorData === "string") {
                    errorMessage = errorData;
                } else if (errorData.detail) {
                    errorMessage = errorData.detail;
                } else if (errorData.items) {
                    // Stock validation errors — show which items have insufficient stock
                    const stockErrors = Object.entries(errorData.items)
                        .map(([product, msg]) => `${product}: ${msg}`)
                        .join("\n");
                    errorMessage = "Omborda mahsulot yetarli emas:\n" + stockErrors;
                } else {
                    // Generic field-level errors
                    const fieldErrors = Object.entries(errorData)
                        .map(([key, val]) => {
                            const value = typeof val === 'object' && !Array.isArray(val)
                                ? Object.entries(val).map(([k, v]) => `${k}: ${v}`).join(", ")
                                : (Array.isArray(val) ? val.join(", ") : val);
                            return `${key}: ${value}`;
                        })
                        .join("\n");
                    errorMessage = fieldErrors || errorMessage;
                }
            }
            alert(errorMessage);

        } finally {
            setLoading(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center bg-secondary py-12">
                <div className="container mx-auto px-4 max-w-lg">
                    <div className="bg-white rounded-3xl shadow-soft p-8 md:p-12 text-center">
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm animate-bounce">
                            <CheckCircle size={40} />
                        </div>
                        <h1 className="text-3xl font-bold text-dark mb-4">Buyurtmangiz qabul qilindi!</h1>
                        <p className="text-gray-500 mb-2">Buyurtma raqami: <span className="font-bold text-dark">#{orderId}</span></p>
                        <p className="text-gray-500 mb-10 leading-relaxed">
                            Tez orada kuryerimiz siz bilan bog'lanadi. Buyurtma holatini "Buyurtmalarim" bo'limida kuzatib borishingiz mumkin.
                        </p>

                        <div className="space-y-4">
                            <Link
                                to="/orders"
                                className="block w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 transition-all active:scale-95"
                            >
                                Buyurtmalarimga o'tish
                            </Link>
                            <p className="text-sm text-gray-400">3 soniyadan so'ng avtomatik o'tiladi...</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-secondary py-8">
            <div className="container mx-auto px-4 max-w-5xl">
                <Link to="/cart" className="inline-flex items-center text-gray-500 hover:text-dark mb-6 transition-colors font-medium">
                    <ChevronLeft size={20} className="mr-1" />
                    Savatchaga qaytish
                </Link>

                <h1 className="text-3xl font-bold text-dark mb-8">Buyurtmani rasmiylashtirish</h1>

                <form onSubmit={handleOrderSubmit} className="flex flex-col lg:flex-row gap-8">
                    {/* Main Sections */}
                    <div className="flex-1 space-y-6">
                        {/* Order Recap - TOP POSITION */}
                        <section className="bg-white rounded-2xl shadow-sm p-6 overflow-hidden">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold text-dark">Sizning buyurtmangiz</h2>
                                <Link to="/cart" className="text-primary text-sm font-bold hover:underline">O'zgartirish</Link>
                            </div>
                            <div className="space-y-3">
                                {cart.map(item => (
                                    <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                                        <div className="w-14 h-14 flex-shrink-0 bg-white rounded-lg border border-gray-100 p-1 flex items-center justify-center">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-dark truncate">{item.name}</p>
                                            <p className="text-xs text-gray-400">{item.quantity} dona</p>
                                        </div>
                                        <div className="text-sm font-bold text-dark whitespace-nowrap">
                                            {(item.price * item.quantity).toLocaleString()} so'm
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Recipient Data - ABOVE DELIVERY METHOD */}
                        <section className="bg-white rounded-2xl shadow-sm p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <User className="text-primary" size={24} />
                                <h2 className="text-xl font-bold text-dark">Qabul qiluvchi ma'lumotlari</h2>
                            </div>

                            <div className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Familiya</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Masalan: Nishonov"
                                            className="w-full p-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                                            value={formData.lastName}
                                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Ism</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Masalan: Abdulla"
                                            className="w-full p-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                                            value={formData.firstName}
                                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Telefon raqami</label>
                                    <input
                                        type="tel"
                                        required
                                        placeholder="+998 90 123-45-67"
                                        className="w-full p-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                                        value={formData.phone}
                                        onChange={handlePhoneChange}
                                        maxLength={17}
                                    />
                                    {formData.phone && !isValidPhone(formData.phone) && (
                                        <p className="text-xs text-red-500 mt-1 ml-1">Format: +998 XX XXX-XX-XX</p>
                                    )}
                                </div>
                            </div>
                        </section>

                        {/* Delivery Method */}
                        <section className="bg-white rounded-2xl shadow-sm p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <Truck className="text-primary" size={24} />
                                <h2 className="text-xl font-bold text-dark">Yetkazib berish usuli</h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div
                                    onClick={() => setDeliveryMethod("pickup")}
                                    className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${deliveryMethod === "pickup" ? "border-primary bg-primary/5" : "border-gray-100 hover:border-gray-200"}`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="font-bold text-dark">Topshirish punkti</span>
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${deliveryMethod === "pickup" ? "border-primary" : "border-gray-300"}`}>
                                            {deliveryMethod === "pickup" && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        Ertaga bepul yetkazamiz. Buyurtmani 5 kun davomida saqlash.
                                    </p>
                                </div>

                                <div
                                    onClick={() => setDeliveryMethod("courier")}
                                    className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${deliveryMethod === "courier" ? "border-primary bg-primary/5" : "border-gray-100 hover:border-gray-200"}`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="font-bold text-dark">Kuryer orqali</span>
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${deliveryMethod === "courier" ? "border-primary" : "border-gray-300"}`}>
                                            {deliveryMethod === "courier" && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        Manzilingizga kuryer orqali yetkazamiz.
                                    </p>
                                </div>
                            </div>

                            {deliveryMethod === "pickup" ? (
                                <div className="mt-6 p-4 bg-gray-50 rounded-xl flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-primary shadow-sm">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-dark">Olib ketish punkti</p>
                                        <p className="text-xs text-gray-500">Toshkent, Yunusobod tumani...</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="mt-6 space-y-4">
                                    {/* Map */}
                                    <div className="rounded-2xl overflow-hidden border-2 border-gray-100 shadow-sm" style={{ height: "350px" }}>
                                        <MapContainer
                                            center={mapCenter}
                                            zoom={12}
                                            style={{ height: "100%", width: "100%" }}
                                            scrollWheelZoom={true}
                                        >
                                            <TileLayer
                                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                            />
                                            <LocationMarker
                                                position={mapPosition}
                                                setPosition={setMapPosition}
                                                setAddress={(addr) => setFormData(prev => ({ ...prev, address: addr }))}
                                            />
                                        </MapContainer>
                                    </div>

                                    {/* Selected location info */}
                                    {mapPosition && (
                                        <div className="p-4 bg-green-50 rounded-xl flex items-start gap-3 border border-green-100">
                                            <MapPin size={20} className="text-green-600 mt-0.5 flex-shrink-0" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-bold text-green-800 mb-1">Manzil tanlandi</p>
                                                <p className="text-xs text-green-600 break-words">{formData.address || "Manzil yuklanmoqda..."}</p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setMapPosition(null);
                                                    setFormData(prev => ({ ...prev, address: "" }));
                                                }}
                                                className="text-green-400 hover:text-green-600 transition-colors flex-shrink-0"
                                            >
                                                <X size={18} />
                                            </button>
                                        </div>
                                    )}

                                    {!mapPosition && (
                                        <div className="p-4 bg-yellow-50 rounded-xl flex items-center gap-3 border border-yellow-100">
                                            <MapPin size={20} className="text-yellow-600" />
                                            <p className="text-sm text-yellow-700">Xaritadan yetkazib berish manzilini tanlang</p>
                                        </div>
                                    )}

                                    {/* Manual address override */}
                                    <input
                                        type="text"
                                        placeholder="Manzilni qo'lda kiriting yoki xaritadan tanlang"
                                        className="w-full p-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                                        value={formData.address}
                                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    />
                                </div>
                            )}
                        </section>

                        {/* Payment Method */}
                        <section className="bg-white rounded-2xl shadow-sm p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <CreditCard className="text-primary" size={24} />
                                <h2 className="text-xl font-bold text-dark">To'lov usuli</h2>
                            </div>

                            <div className="space-y-3">
                                <label className={`flex items-center p-4 rounded-xl border-2 transition-all cursor-pointer ${paymentMethod === "card" ? "border-primary bg-primary/5" : "border-gray-100"}`}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        className="hidden"
                                        checked={paymentMethod === "card"}
                                        onChange={() => setPaymentMethod("card")}
                                    />
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 ${paymentMethod === "card" ? "border-primary" : "border-gray-300"}`}>
                                        {paymentMethod === "card" && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CreditCard size={18} className="text-primary" />
                                        <span className="font-bold text-dark">Karta</span>
                                    </div>
                                </label>

                                <label className={`flex items-center p-4 rounded-xl border-2 transition-all cursor-pointer ${paymentMethod === "cash" ? "border-primary bg-primary/5" : "border-gray-100"}`}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        className="hidden"
                                        checked={paymentMethod === "cash"}
                                        onChange={() => setPaymentMethod("cash")}
                                    />
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 ${paymentMethod === "cash" ? "border-primary" : "border-gray-300"}`}>
                                        {paymentMethod === "cash" && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                                    </div>
                                    <span className="font-bold text-dark">Naqd</span>
                                </label>
                            </div>
                        </section>
                    </div>

                    {/* Sidebar Summary */}
                    <div className="w-full lg:w-96">
                        <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24 border border-gray-50">
                            <h3 className="font-bold text-lg text-dark mb-6">Buyurtma ma'lumotlari</h3>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Mahsulotlar ({cart.length}):</span>
                                    <span className="font-bold text-dark">{totalPrice.toLocaleString()} so'm</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Yetkazib berish:</span>
                                    <span className="text-green-600 font-bold">Bepul</span>
                                </div>
                            </div>

                            <div className="border-t border-dashed border-gray-100 pt-6 mb-8">
                                <div className="flex justify-between items-end">
                                    <span className="font-bold text-dark">Jami:</span>
                                    <span className="text-2xl font-bold text-primary">{totalPrice.toLocaleString()} so'm</span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary hover:bg-primary-hover disabled:bg-gray-300 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 transition-all active:scale-95 text-lg"
                            >
                                {loading ? "Rasmiylashtirilmoqda..." : "Buyurtma berish"}
                            </button>

                            <p className="text-[10px] text-gray-400 mt-6 text-center leading-relaxed">
                                Buyurtma berish tugmasini bosish orqali <span className="text-primary underline cursor-pointer">foydalanish shartlariga</span> rozilik bildirasiz
                            </p>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
