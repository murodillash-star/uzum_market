import api from "./axios";

export const productService = {
    getAll: async (params = {}) => {
        const response = await api.get("products/", { params });
        return response.data.map(transformProduct);
    },
    getById: async (id) => {
        const response = await api.get(`products/${id}/`);
        return transformProduct(response.data);
    }
};

export const categoryService = {
    getAll: async () => {
        const response = await api.get("categories/");
        return response.data;
    }
};

export const authService = {
    login: async (username, password) => {
        const response = await api.post("auth/login/", { username, password });
        if (response.data.access) {
            localStorage.setItem("token", response.data.access);
            localStorage.setItem("refresh", response.data.refresh);
        }
        return response.data;
    },
    register: async (userData) => {
        const response = await api.post("auth/register/", userData);
        return response.data;
    },
    logout: () => {
        localStorage.removeItem("token");
        localStorage.removeItem("refresh");
    }
};

// Use real API image, fallback to placeholder if null
const transformProduct = (product) => ({
    ...product,
    price: parseFloat(product.price) || 0,
    image: product.image || `https://placehold.co/400x400?text=${encodeURIComponent(product.name?.charAt(0) || 'P')}`,
    images: product.image
        ? [product.image]
        : [`https://placehold.co/600x600?text=${encodeURIComponent(product.name || 'Product')}`],
    rating: (Math.random() * (5 - 3.5) + 3.5).toFixed(1),
    reviews: Math.floor(Math.random() * 200) + 10
});
