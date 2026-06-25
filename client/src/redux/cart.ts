import { createSlice, SliceCaseReducers } from "@reduxjs/toolkit";
import { ProductDTO } from "../api/api";
import store from "./store";

const cartSlice = createSlice<{
    products: (ProductDTO & { quantity: number, totalPrice: number })[];
    totalQuantity: number;
    totalAmount: number;
}, SliceCaseReducers<{
    products: (ProductDTO & { quantity: number, totalPrice: number })[];
    totalQuantity: number;
    totalAmount: number;
}>, string>({
    name: "cart",
    initialState: {
        products: [],
        totalQuantity: 0,
        totalAmount: 0
    },
    reducers: {

        addProduct: (prevState, action) => {
            const newItem = action.payload as ProductDTO;
            const existingItem = prevState.products.find(item => item.id === newItem.id);

            prevState.totalQuantity++;

            if (!existingItem) {
                prevState.products.push({
                    ...newItem,
                    quantity: 1,
                    totalPrice: newItem.price
                });
            } else {
                existingItem.quantity++;
                existingItem.totalPrice += newItem.price;
            }
            prevState.totalAmount = prevState.products.reduce(
                (acc, curr) => acc + curr.price * curr.quantity, 0
            );
        },
        removeProduct: (prevState, action) => {
            const productId = action.payload as string | object;
            prevState.products = prevState.products.filter(item => item.id !== productId);

            // Recalculate totals
            prevState.totalQuantity = prevState.products.reduce(
                (acc, curr) => acc + curr.quantity, 0
            );
            prevState.totalAmount = prevState.products.reduce(
                (acc, curr) => acc + curr.price * curr.quantity, 0
            );
        }
    },

});

export const cartActions = cartSlice.actions;

export type RootState = ReturnType<typeof store.getState>;

export const selectGetCartTotalQuantity = (state: RootState) => state.cart.totalQuantity;
export const selectGetCartTotalAmount = (state: RootState) => state.cart.totalAmount;
export const selectGetCartProducts = (state: RootState) => state.cart.products;

export default cartSlice.reducer;