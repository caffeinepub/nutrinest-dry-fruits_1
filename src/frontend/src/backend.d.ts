import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface OrderItem {
    productName: string;
    quantity: bigint;
    price: bigint;
}
export interface TrackingUpdate {
    status: TrackingStatus;
    message: string;
    timestamp: bigint;
}
export interface PublicOrder {
    id: bigint;
    customerName: string;
    status: TrackingStatus;
    email: string;
    totalAmount: bigint;
    address: string;
    paymentId: string;
    timestamp: bigint;
    phone: string;
    items: Array<OrderItem>;
    trackingUpdates: Array<TrackingUpdate>;
}
export interface Product {
    id: bigint;
    name: string;
    unit: string;
    pricePerKg: bigint;
    description: string;
    imageEmoji: string;
    category: string;
}
export enum TrackingStatus {
    shipped = "shipped",
    cancelled = "cancelled",
    outForDelivery = "outForDelivery",
    placed = "placed",
    delivered = "delivered",
    confirmed = "confirmed",
    processing = "processing",
    packed = "packed"
}
export interface backendInterface {
    getAllOrders(): Promise<Array<PublicOrder>>;
    getOrder(orderId: bigint): Promise<PublicOrder | null>;
    getProducts(): Promise<Array<Product>>;
    getStatusText(status: TrackingStatus): Promise<string>;
    placeOrder(customerName: string, address: string, phone: string, email: string, items: Array<OrderItem>, totalAmount: bigint, paymentId: string): Promise<bigint>;
    updateOrderStatus(orderId: bigint, newStatus: TrackingStatus, message: string): Promise<boolean>;
}
