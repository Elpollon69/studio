
"use client"

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, Heart, ShoppingBag, Star, ShieldCheck, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/lib/store';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const products = [
  { id: '1', name: 'Camisa de Lino Blanca', price: 45.99, image: PlaceHolderImages.find(i => i.id === 'shirt-1')?.imageUrl, description: 'Una camisa de lino premium perfecta para climas cálidos. Transpirable, elegante y duradera. Hecha con materiales 100% orgánicos.', sizes: ['S', 'M', 'L', 'XL'] },
  { id: '2', name: 'Pantalón Slim Fit', price: 59.99, image: PlaceHolderImages.find(i => i.id === 'pant-1')?.imageUrl, description: 'Pantalones modernos con corte slim fit. Ideales para el día a día o eventos semi-formales. Tejido elástico para máxima comodidad.', sizes: ['28', '30', '32', '34'] },
  { id: '3', name: 'Vestido de Noche Elegante', price: 129.99, image: PlaceHolderImages.find(i => i.id === 'dress-1')?.imageUrl, description: 'Vestido de gala diseñado para destacar. Silueta favorecedora y detalles en seda. La elección perfecta para tus noches más especiales.', sizes: ['XS', 'S', 'M', 'L'] },
  { id: '4', name: 'Chaqueta de Cuero Premium', price: 199.99, image: PlaceHolderImages.find(i => i.id === 'jacket-1')?.imageUrl, description: 'Chaqueta de cuero auténtico con acabados artesanales. Un clásico que nunca pasa de moda. Resistente al viento y extremadamente estilosa.', sizes: ['M', 'L', 'XL'] },
];

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useApp();
  const { toast } = useToast();
  const [selectedSize, setSelectedSize] = useState('');
  
  const product = products.find(p => p.id === id);

  if (!product) return <div className="p-10 text-center">Producto no encontrado</div>;

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Error",
        description: "Por favor selecciona una talla",
        variant: "destructive",
      });
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image!,
      size: selectedSize,
      quantity: 1
    });

    toast({
      title: "¡Añadido!",
      description: "El producto se ha añadido a tu carrito.",
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center">
        <button 
          onClick={() => router.back()}
          className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md">
          <Heart className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Image Gallery */}
      <div className="relative w-full aspect-[3/4] bg-secondary">
        <Image 
          src={product.image || "https://picsum.photos/seed/p/800/1200"} 
          alt={product.name} 
          fill 
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-6 p-6 -mt-8 bg-white rounded-t-[32px] relative shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold font-headline">{product.name}</h1>
            <div className="flex items-center gap-1 mt-1 text-yellow-500">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-xs font-bold text-foreground">4.8</span>
              <span className="text-xs text-muted-foreground ml-1">(120 reseñas)</span>
            </div>
          </div>
          <p className="text-2xl font-bold text-accent">${product.price}</p>
        </div>

        <section>
          <h3 className="font-bold mb-3">Selecciona Talla</h3>
          <div className="flex gap-3">
            {product.sizes.map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  "w-12 h-12 flex items-center justify-center rounded-xl border-2 font-bold transition-all",
                  selectedSize === size 
                    ? "border-accent bg-accent text-white" 
                    : "border-secondary bg-secondary text-muted-foreground"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3 className="font-bold mb-2">Descripción</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {product.description}
          </p>
        </section>

        <section className="flex gap-4 p-4 bg-secondary/50 rounded-2xl">
          <div className="flex flex-col items-center flex-1 gap-1">
            <ShieldCheck className="w-5 h-5 text-accent" />
            <span className="text-[10px] font-bold">Garantía</span>
          </div>
          <div className="w-px bg-border my-2" />
          <div className="flex flex-col items-center flex-1 gap-1">
            <Truck className="w-5 h-5 text-accent" />
            <span className="text-[10px] font-bold">Envío Gratis</span>
          </div>
        </section>

        <div className="flex gap-4 mt-2">
          <Button 
            className="flex-1 h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold flex gap-2"
            onClick={handleAddToCart}
          >
            <ShoppingBag className="w-5 h-5" />
            Añadir al Carrito
          </Button>
        </div>
      </div>
    </div>
  );
}
