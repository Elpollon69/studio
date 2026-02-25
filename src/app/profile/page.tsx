
"use client"

import { LogOut, Settings, CreditCard, Heart, Package, Shield, ChevronRight, Mail } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useApp } from '@/lib/store';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export default function ProfilePage() {
  const { user, login, logout } = useApp();

  const menuItems = [
    { label: 'Mis Pedidos', icon: Package },
    { label: 'Lista de Deseos', icon: Heart },
    { label: 'Métodos de Pago', icon: CreditCard },
    { label: 'Mis Donaciones', icon: Heart, color: 'text-accent' },
    { label: 'Seguridad', icon: Shield },
    { label: 'Ajustes', icon: Settings },
  ];

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-8 text-center gap-8">
        <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center">
          <Shield className="w-10 h-10 text-accent" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold font-headline">Únete a StylePulse</h1>
          <p className="text-sm text-muted-foreground">Inicia sesión para gestionar tus compras, donaciones y obtener ofertas exclusivas.</p>
        </div>
        <Button 
          onClick={login}
          className="w-full h-14 rounded-2xl bg-white border-2 border-border text-primary hover:bg-secondary flex gap-3 font-bold"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continuar con Google
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 pb-8">
      {/* Header Profile */}
      <div className="bg-primary text-white p-8 pt-12 rounded-b-[40px] shadow-lg flex flex-col items-center gap-4">
        <div className="relative w-24 h-24 rounded-full border-4 border-white/20 overflow-hidden">
          <Image src={user.avatar} alt={user.name} fill className="object-cover" />
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold">{user.name}</h2>
          <div className="flex items-center justify-center gap-1 text-white/60 text-xs mt-1">
            <Mail className="w-3 h-3" />
            <span>{user.email}</span>
          </div>
        </div>
        <div className="flex gap-6 mt-4 w-full">
          <div className="flex-1 text-center bg-white/10 rounded-2xl py-3">
            <p className="text-lg font-bold">12</p>
            <p className="text-[10px] uppercase font-bold text-white/60">Pedidos</p>
          </div>
          <div className="flex-1 text-center bg-white/10 rounded-2xl py-3">
            <p className="text-lg font-bold">4</p>
            <p className="text-[10px] uppercase font-bold text-white/60">Donaciones</p>
          </div>
        </div>
      </div>

      {/* Menu Options */}
      <div className="px-6 flex flex-col gap-2">
        {menuItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button 
              key={idx} 
              className="flex items-center justify-between p-4 bg-white border border-border rounded-2xl hover:bg-secondary transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={cn("p-2 rounded-xl bg-secondary", item.color || "text-primary")}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-semibold">{item.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          );
        })}
      </div>

      <div className="px-6">
        <Button 
          variant="ghost" 
          onClick={logout}
          className="w-full h-14 rounded-2xl text-destructive hover:text-destructive hover:bg-destructive/10 flex gap-2 font-bold"
        >
          <LogOut className="w-5 h-5" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
  );
}
