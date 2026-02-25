
"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, Heart, PlusCircle, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useApp } from '@/lib/store';

export function MobileNav() {
  const pathname = usePathname();
  const { cart } = useApp();
  
  const navItems = [
    { label: 'Home', icon: Home, href: '/' },
    { label: 'Donar', icon: PlusCircle, href: '/donate' },
    { label: 'Carrito', icon: ShoppingBag, href: '/cart', badge: cart.length },
    { label: 'Perfil', icon: User, href: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border z-50 safe-area-bottom">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full relative transition-colors",
                isActive ? "text-accent" : "text-muted-foreground"
              )}
            >
              <Icon className={cn("w-6 h-6 mb-1", isActive && "stroke-[2.5px]")} />
              <span className="text-[10px] font-medium">{item.label}</span>
              {item.badge ? (
                <span className="absolute top-2 right-1/2 translate-x-3 bg-accent text-white text-[8px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
