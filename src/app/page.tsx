
"use client"

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Bell, SlidersHorizontal, Heart } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'all', name: 'Todo' },
  { id: 'shirts', name: 'Camisas', image: PlaceHolderImages.find(i => i.id === 'cat-shirts')?.imageUrl },
  { id: 'pants', name: 'Pantalones', image: PlaceHolderImages.find(i => i.id === 'cat-pants')?.imageUrl },
  { id: 'dresses', name: 'Vestidos', image: PlaceHolderImages.find(i => i.id === 'cat-dresses')?.imageUrl },
  { id: 'jackets', name: 'Chaquetas', image: PlaceHolderImages.find(i => i.id === 'cat-jackets')?.imageUrl },
];

const products = [
  { id: '1', name: 'Camisa de Lino Blanca', price: 45.99, image: PlaceHolderImages.find(i => i.id === 'shirt-1')?.imageUrl, category: 'shirts' },
  { id: '2', name: 'Pantalón Slim Fit', price: 59.99, image: PlaceHolderImages.find(i => i.id === 'heart-1')?.imageUrl || PlaceHolderImages.find(i => i.id === 'pant-1')?.imageUrl, category: 'pants' },
  { id: '3', name: 'Vestido de Noche Elegante', price: 129.99, image: PlaceHolderImages.find(i => i.id === 'dress-1')?.imageUrl, category: 'dresses' },
  { id: '4', name: 'Chaqueta de Cuero Premium', price: 199.99, image: PlaceHolderImages.find(i => i.id === 'jacket-1')?.imageUrl, category: 'jackets' },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter(p => 
    (activeCategory === 'all' || p.category === activeCategory) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const heroImage = PlaceHolderImages.find(i => i.id === 'hero');

  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-headline tracking-tight">StylePulse</h1>
          <p className="text-xs text-muted-foreground">Encuentra tu estilo ideal</p>
        </div>
        <div className="flex gap-3">
          <button className="p-2 bg-secondary rounded-full">
            <Bell className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Buscar ropa..." 
            className="pl-10 h-12 bg-secondary border-none rounded-xl"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="p-3 bg-primary text-white rounded-xl">
          <SlidersHorizontal className="w-6 h-6" />
        </button>
      </div>

      {/* Hero Banner */}
      <div className="relative h-44 w-full rounded-2xl overflow-hidden shadow-lg group">
        <Image 
          src={heroImage?.imageUrl || "https://picsum.photos/seed/style/800/400"} 
          alt="StylePulse Hero" 
          fill 
          className="object-cover transition-transform group-hover:scale-105 duration-500"
          data-ai-hint={heroImage?.imageHint || "fashion urban"}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col justify-center p-6">
          <Badge className="w-fit mb-2 bg-accent hover:bg-accent border-none">Nueva Colección</Badge>
          <h2 className="text-white text-xl font-bold mb-1">Ofertas de Invierno</h2>
          <p className="text-white/80 text-xs mb-3">Hasta 50% de descuento</p>
          <Link href="/shop" className="bg-white text-primary text-xs font-bold px-4 py-2 rounded-lg w-fit">
            Ver Ahora
          </Link>
        </div>
      </div>

      {/* Categories */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">Categorías</h3>
          <button className="text-accent text-xs font-semibold">Ver Todo</button>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          {categories.map((cat) => (
            <button 
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="flex flex-col items-center gap-2 min-w-[70px]"
            >
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center transition-all overflow-hidden border-2",
                activeCategory === cat.id ? "border-accent" : "border-transparent bg-secondary"
              )}>
                {cat.image ? (
                  <Image src={cat.image} alt={cat.name} width={64} height={64} className="object-cover h-full w-full" />
                ) : (
                  <div className="font-bold text-xl uppercase">{cat.name[0]}</div>
                )}
              </div>
              <span className={cn(
                "text-[10px] font-semibold transition-colors",
                activeCategory === cat.id ? "text-accent" : "text-muted-foreground"
              )}>{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="pb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">Para Ti</h3>
          <button className="text-accent text-xs font-semibold">Filtros</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`}>
              <Card className="border-none shadow-sm overflow-hidden group">
                <div className="relative aspect-[3/4] w-full bg-secondary overflow-hidden">
                  <Image 
                    src={product.image || "https://picsum.photos/seed/p/400/600"} 
                    alt={product.name} 
                    fill 
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <button className="absolute top-2 right-2 p-1.5 bg-white/80 backdrop-blur-sm rounded-full shadow-sm">
                    <Heart className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
                <div className="p-3">
                  <h4 className="text-sm font-semibold truncate">{product.name}</h4>
                  <p className="text-accent font-bold mt-1">${product.price}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
