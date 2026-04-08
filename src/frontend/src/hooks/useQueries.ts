import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export interface Product {
  id: string;
  name: string;
  description: string;
  pricePerKg: number;
  imageUrl: string;
  category: string;
  inStock: boolean;
  unit?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface TrackingUpdate {
  timestamp: bigint;
  status: string;
  message: string;
}

export interface CustomerOrder {
  id: string;
  timestamp: bigint;
  name: string;
  address: string;
  phone: string;
  email: string;
  items: OrderItem[];
  totalAmount: number;
  paymentId: string;
  status: OrderStatus;
  trackingUpdates: TrackingUpdate[];
}

export type OrderStatus =
  | { Pending: null }
  | { Confirmed: null }
  | { Processing: null }
  | { Shipped: null }
  | { OutForDelivery: null }
  | { Delivered: null }
  | { Cancelled: null };

export function useGetProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).getProducts();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGetOrder(orderId: string) {
  const { actor, isFetching } = useActor();
  return useQuery<CustomerOrder | null>({
    queryKey: ["order", orderId],
    queryFn: async () => {
      if (!actor || !orderId) return null;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (actor as any).getOrder(orderId);
      // Handle Motoko Option type: [] = None, [value] = Some
      if (Array.isArray(result)) {
        return result.length > 0 ? (result[0] as CustomerOrder) : null;
      }
      return (result as CustomerOrder) ?? null;
    },
    enabled: !!actor && !isFetching && !!orderId,
    refetchInterval: 30 * 1000, // poll every 30s for live tracking
  });
}

export interface PlaceOrderParams {
  name: string;
  address: string;
  phone: string;
  email: string;
  items: OrderItem[];
  totalAmount: number;
  paymentId: string;
}

export function usePlaceOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation<string, Error, PlaceOrderParams>({
    mutationFn: async (params) => {
      if (!actor) throw new Error("Backend not ready");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const orderId = await (actor as any).placeOrder(
        params.name,
        params.address,
        params.phone,
        params.email,
        params.items,
        params.totalAmount,
        params.paymentId,
      );
      return orderId as string;
    },
    onSuccess: (orderId) => {
      queryClient.invalidateQueries({ queryKey: ["order", orderId] });
    },
  });
}
