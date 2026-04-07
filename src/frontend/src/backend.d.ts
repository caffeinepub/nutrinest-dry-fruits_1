import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Order {
    customerName: string;
    address: string;
    timestamp: bigint;
    phone: string;
    items: Array<OrderItem>;
}
export interface Product {
    name: string;
    unit: string;
    pricePerKg: bigint;
    description: string;
}
export interface OrderItem {
    productName: string;
    quantity: bigint;
    price: bigint;
}
export interface backendInterface {
    getAllOrders(): Promise<Array<Order>>;
    getProducts(): Promise<Array<Product>>;
    placeOrder(customerName: string, address: string, phone: string, items: Array<OrderItem>): Promise<void>;
}
