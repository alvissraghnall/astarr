import { api } from "../api/client";
import { ProductDTO } from "../api/api";

export const getProducts = async (cat?: string): Promise<ProductDTO[]> => {
    try {
        const products = await api.api.productControllerGetProducts({
            new: false,
            category: cat ?? "",
        });
        return products;
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const getProduct = async (id: string): Promise<ProductDTO | null> => {
    try {
        const product = await api.api.productControllerGetProduct(id);
        return product;
    } catch (error) {
        console.error(error);
        return null;
    }
}