import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { Package, ChevronRight, Calendar, CreditCard, Clock, Truck, CheckCircle, XCircle } from "lucide-react";

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                const response = await api.get("orders/");
                setOrders(response.data);
            } catch (error) {
                console.error("Failed to fetch orders:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const getStatusIcon = (status) => {
        switch (status?.toLowerCase()) {
            case "delivered": return <CheckCircle className="text-green-500" size={16} />;
            case "pending": return <Clock className="text-yellow-500" size={16} />;
            case "shipped": return <Truck className="text-blue-500" size={16} />;
            case "cancelled": return <XCircle className="text-red-500" size={16} />;
            default: return <Package className="text-gray-400" size={16} />;
        }
    };

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case "delivered": return "bg-green-50 text-green-700 border-green-100";
            case "pending": return "bg-yellow-50 text-yellow-700 border-yellow-100";
            case "shipped": return "bg-blue-50 text-blue-700 border-blue-100";
            case "cancelled": return "bg-red-50 text-red-700 border-red-100";
            default: return "bg-gray-50 text-gray-700 border-gray-100";
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-secondary">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-4 bg-secondary">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 text-gray-300 shadow-sm">
                    <Package size={40} />
                </div>
                <h2 className="text-2xl font-bold text-dark mb-2">Buyurtmalar hali yo'q</h2>
                <p className="text-gray-500 mb-8 max-w-sm">
                    Sizda hali hech qanday buyurtma mavjud emas. Xarid qilishni boshlash vaqti keldi!
                </p>
                <Link to="/" className="bg-primary text-white font-bold py-3.5 px-10 rounded-2xl hover:bg-primary-hover transition-all shadow-lg shadow-primary/20 active:scale-95">
                    Xarid qilish
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-secondary py-10">
            <div className="container mx-auto px-4 max-w-4xl">
                <h1 className="text-3xl font-bold text-dark mb-8">Mening buyurtmalarim</h1>

                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order.id} className="bg-white rounded-3xl shadow-soft border border-gray-100 overflow-hidden hover:shadow-card transition-all group">
                            {/* Order Header */}
                            <div className="p-6 border-b border-gray-50 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-gray-50 rounded-2xl text-dark">
                                        <Package size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-dark">Buyurtma #{order.id}</h3>
                                        <div className="flex items-center gap-2 text-sm text-gray-400 mt-1">
                                            <Calendar size={14} />
                                            {new Date(order.created_at).toLocaleDateString("uz-UZ", { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </div>
                                    </div>
                                </div>

                                <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-bold ${getStatusColor(order.status)} uppercase tracking-wider`}>
                                    {getStatusIcon(order.status)}
                                    {order.status || 'Kutilmoqda'}
                                </div>
                            </div>

                            {/* Order Content */}
                            <div className="p-6">
                                <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                                    {/* Item Thumbnails */}
                                    <div className="flex -space-x-4 overflow-hidden py-2 px-1">
                                        {(order.items || []).map((item, idx) => (
                                            <div key={idx} className="w-16 h-16 rounded-xl bg-gray-50 border-4 border-white shadow-sm flex-shrink-0 flex items-center justify-center p-1.5 overflow-hidden">
                                                {/* Note: In real API, we'd need item images. Assuming item.product_image or fallback */}
                                                <img
                                                    src={`https://placehold.co/100x100?text=${item.product_name?.charAt(0) || 'P'}`}
                                                    alt={item.product_name}
                                                    className="w-full h-full object-contain mix-blend-multiply"
                                                />
                                            </div>
                                        ))}
                                        {(order.items?.length || 0) > 4 && (
                                            <div className="w-16 h-16 rounded-xl bg-gray-100 border-4 border-white shadow-sm flex items-center justify-center text-gray-500 font-bold text-sm">
                                                +{(order.items?.length || 0) - 4}
                                            </div>
                                        )}
                                    </div>

                                    {/* Summary */}
                                    <div className="flex-1 md:border-l md:border-gray-100 md:pl-8 space-y-2 w-full">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-gray-400 font-medium">To'lov holati:</span>
                                            <span className="text-dark font-bold flex items-center gap-2">
                                                <CreditCard size={14} className="text-gray-400" />
                                                Karta orqali
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-400 font-medium text-sm">Umumiy summa:</span>
                                            <span className="text-xl font-bold text-primary">{(parseFloat(order.total_price) || 0).toLocaleString()} so'm</span>
                                        </div>
                                    </div>

                                    {/* Action */}
                                    <div className="w-full md:w-auto mt-4 md:mt-0">
                                        <button className="w-full md:w-auto px-6 py-3 bg-gray-50 hover:bg-gray-100 text-dark font-bold rounded-2xl transition-all flex items-center justify-center gap-2 border border-gray-100 active:scale-95">
                                            Batafsil
                                            <ChevronRight size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
