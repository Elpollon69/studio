
"use client"

import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useApp } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useApp();
  const { toast } = useToast();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 5.99 : 0;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    toast({
      title: "Pedido realizado",
      description: "¡Gracias por tu compra en StylePulse!",
    });
    clearCart();
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-6 p-6 text-center">
        <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center">
          <ShoppingBag className="w-12 h-12 text-muted-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-bold">Tu carrito está vacío</h2>
          <p className="text-sm text-muted-foreground mt-2">¿Aún no has encontrado nada que te guste?</p>
        </div>
        <Button asChild className="rounded-2xl h-12 px-8 bg-primary text-white">
          <Link href="/">Ir a la tienda</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-6 min-h-screen">
      <header>
        <h1 className="text-2xl font-bold font-headline tracking-tight">Mi Carrito</h1>
        <p className="text-xs text-muted-foreground mt-1">Tienes {cart.length} productos seleccionados</p>
      </header>

      <div className="flex flex-col gap-4">
        {cart.map((item) => (
          <div key={`${item.id}-${item.size}`} className="flex gap-4 p-3 bg-white border border-border rounded-2xl shadow-sm">
            <div className="relative w-20 h-24 rounded-xl overflow-hidden shrink-0 bg-secondary">
              <Image src={item.image} alt={item.name} fill className="object-cover" />
            </div>
            <div className="flex flex-col justify-between flex-1 py-1">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="text-sm font-bold truncate pr-2">{item.name}</h3>
                  <button 
                    onClick={() => removeFromCart(item.id, item.size)}
                    className="text-destructive p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">Talla: <span className="font-bold">{item.size}</span></p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-accent font-bold">${item.price}</p>
                <div className="flex items-center gap-2 bg-secondary rounded-lg px-2 py-1">
                  <button className="p-0.5"><Minus className="w-3 h-3" /></button>
                  <span className="text-xs font-bold">{item.quantity}</span>
                  <button className="p-0.5"><Plus className="w-3 h-3" /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto space-y-4 pt-6">
        <div className="space-y-2 border-t border-dashed pt-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Envío</span>
            <span className="font-semibold">${shipping.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t border-border pt-2 mt-2">
            <span>Total</span>
            <span className="text-accent">${total.toFixed(2)}</span>
          </div>
        </div>
        
        <Button 
          className="w-full h-14 rounded-2xl bg-primary text-white font-bold flex gap-2 group"
          onClick={handleCheckout}
        >
          Pagar Ahora
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  );
}
