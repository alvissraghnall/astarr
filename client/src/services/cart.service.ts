import { toast } from "react-toastify";
import { api } from "../api/client";
import { CartDTO } from "../api/api";

export const fetchCart = async (): Promise<CartDTO | null> => {
    try {
        const response = await api.api.cartControllerGetCartForUser();
        return response;
    } catch (err) {
        const error = err as Error;
        console.error(error);
        toast.error(error.message);
        return null;
    }
}

export const createCart = async (cartData: CartDTO): Promise<CartDTO | null> => {
    try {
        const res = await api.api.cartControllerCreateCart(cartData);
        return res;
    } catch (err: unknown) {
        const error = err as Error;
        console.error(error);
        toast.error(error.message);
        return null;
    }
}

export const updateCart = async (cartId: string): Promise<CartDTO | null> => {
    try {
        const res = await api.api.cartControllerUpdateCart(cartId);
        return res;
    } catch (err: unknown) {
        const error = err as Error;
        console.error(error);
        toast.error(error.message);
        return null;
    }
}

export const addProductToCart = async (productId: string, quantity: number): Promise<CartDTO | null> => {
    try {
        const res = await api.api.cartControllerAddProductToCart({ productId, quantity });
        return res;
    } catch (err: unknown) {
        const error = err as Error;
        console.error(error);
        toast.error(error.message);
        return null;
    }
}

export const removeProductFromCart = async (productId: string, quantity?: number): Promise<void> => {
    try {
        await api.api.cartControllerRemoveProductFromCart(productId, { quantity: quantity ?? 0 });
    } catch (err: unknown) {
        const error = err as Error;
        console.error(error);
        toast.error(error.message);
    }
}
