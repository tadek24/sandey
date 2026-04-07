"use client";

import { useCartStore } from "@/store/cartStore";
import { Product } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { ShoppingCart } from "lucide-react";

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <Button 
      size="lg" 
      className="h-16 text-xl rounded-2xl shadow-xl shadow-wood/20 hover:-translate-y-1 transition-transform" 
      onClick={() => addItem(product, 1)}
    >
      <ShoppingCart className="w-6 h-6 mr-3" />
      Dodaj do koszyka
    </Button>
  );
}
