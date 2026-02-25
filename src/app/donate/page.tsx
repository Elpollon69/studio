
"use client"

import { useState } from 'react';
import { Camera, Plus, Sparkles, Loader2, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { generateItemDescription } from '@/ai/flows/generate-item-description-flow';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function DonatePage() {
  const { toast } = useToast();
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [formData, setFormData] = useState({
    clothingType: '',
    brand: '',
    color: '',
    material: '',
    condition: '',
    size: '',
    keywords: '',
    description: '',
  });

  const handleGenerateAI = async () => {
    if (!formData.clothingType || !formData.color || !formData.condition || !formData.size) {
      toast({
        title: "Campos faltantes",
        description: "Por favor completa el tipo, color, condición y talla para usar la IA.",
        variant: "destructive"
      });
      return;
    }

    setIsLoadingAI(true);
    try {
      const result = await generateItemDescription({
        clothingType: formData.clothingType,
        brand: formData.brand,
        color: formData.color,
        material: formData.material,
        condition: formData.condition,
        size: formData.size,
        keywords: formData.keywords,
        purpose: 'donation'
      });
      
      setFormData(prev => ({ ...prev, description: result.description }));
      toast({
        title: "Descripción generada",
        description: "La IA ha creado una descripción atractiva para tu donación.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo generar la descripción en este momento.",
        variant: "destructive"
      });
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "¡Donación Publicada!",
      description: "Gracias por tu generosidad. Alguien contactará contigo pronto.",
    });
    // Reset form...
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <header>
        <h1 className="text-2xl font-bold font-headline">Donar Ropa</h1>
        <p className="text-sm text-muted-foreground">Dale una segunda vida a tus prendas y ayuda a otros.</p>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <section className="flex flex-col gap-4">
          <Label className="font-bold">Fotos de la prenda</Label>
          <div className="flex gap-3">
            <div className="w-24 h-24 rounded-2xl border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-2 bg-secondary/30">
              <Camera className="w-6 h-6 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">Añadir</span>
            </div>
            {/* Placeholder for uploaded photo */}
            <div className="w-24 h-24 rounded-2xl bg-secondary animate-pulse" />
          </div>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="type" className="text-xs font-bold uppercase tracking-wider">Tipo de Ropa</Label>
            <Select onValueChange={(val) => setFormData(p => ({ ...p, clothingType: val }))}>
              <SelectTrigger id="type" className="bg-secondary border-none h-12 rounded-xl">
                <SelectValue placeholder="Ej. Camisa" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="shirt">Camisa</SelectItem>
                <SelectItem value="pant">Pantalón</SelectItem>
                <SelectItem value="dress">Vestido</SelectItem>
                <SelectItem value="jacket">Chaqueta</SelectItem>
                <SelectItem value="shoes">Zapatos</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="size" className="text-xs font-bold uppercase tracking-wider">Talla</Label>
            <Input 
              id="size" 
              placeholder="Ej. M" 
              className="bg-secondary border-none h-12 rounded-xl"
              value={formData.size}
              onChange={(e) => setFormData(p => ({ ...p, size: e.target.value }))}
            />
          </div>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="color" className="text-xs font-bold uppercase tracking-wider">Color</Label>
            <Input 
              id="color" 
              placeholder="Ej. Azul" 
              className="bg-secondary border-none h-12 rounded-xl"
              value={formData.color}
              onChange={(e) => setFormData(p => ({ ...p, color: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="condition" className="text-xs font-bold uppercase tracking-wider">Condición</Label>
            <Select onValueChange={(val) => setFormData(p => ({ ...p, condition: val }))}>
              <SelectTrigger id="condition" className="bg-secondary border-none h-12 rounded-xl">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">Nuevo</SelectItem>
                <SelectItem value="excellent">Excelente</SelectItem>
                <SelectItem value="good">Buen estado</SelectItem>
                <SelectItem value="fair">Usado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </section>

        <section className="space-y-2">
          <div className="flex justify-between items-center mb-1">
            <Label htmlFor="description" className="text-xs font-bold uppercase tracking-wider">Descripción</Label>
            <Button 
              type="button" 
              variant="ghost" 
              size="sm" 
              onClick={handleGenerateAI}
              disabled={isLoadingAI}
              className="text-accent hover:text-accent h-7 px-2 flex gap-1 items-center"
            >
              {isLoadingAI ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
              <span className="text-[10px]">Generar con IA</span>
            </Button>
          </div>
          <Textarea 
            id="description" 
            placeholder="Cuenta un poco sobre la prenda..." 
            className="bg-secondary border-none rounded-xl min-h-[120px] text-sm"
            value={formData.description}
            onChange={(e) => setFormData(p => ({ ...p, description: e.target.value }))}
          />
        </section>

        <Button className="h-14 rounded-2xl bg-primary text-white font-bold text-lg mt-4">
          Publicar Donación
        </Button>
      </form>

      <div className="mt-8 flex gap-3 p-4 bg-accent/10 rounded-2xl border border-accent/20">
        <Info className="w-5 h-5 text-accent shrink-0" />
        <p className="text-xs text-accent-foreground">Tu donación será revisada por nuestro equipo antes de aparecer públicamente para asegurar la calidad de las prendas.</p>
      </div>
    </div>
  );
}
