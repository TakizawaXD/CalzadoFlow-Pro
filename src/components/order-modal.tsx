
"use client"

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ProductionOrder } from '@/app/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';

interface OrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (order: Omit<ProductionOrder, 'id' | 'creationDate' | 'stage'>) => void;
}

const SIZES = ['34', '35', '36', '37', '38', '39', '40', '41', '42'];

export function OrderModal({ open, onOpenChange, onSubmit }: OrderModalProps) {
  const [orderId, setOrderId] = useState('');
  const [client, setClient] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [material, setMaterial] = useState('');
  const [color, setColor] = useState('');
  const [sizes, setSizes] = useState<Record<string, number>>(
    SIZES.reduce((acc, size) => ({ ...acc, [size]: 0 }), {})
  );

  const handleSizeChange = (size: string, val: string) => {
    const num = parseInt(val) || 0;
    setSizes(prev => ({ ...prev, [size]: num }));
  };

  const totalPairs = Object.values(sizes).reduce((sum, q) => sum + q, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId || !client) return;
    
    onSubmit({
      orderId,
      clientName: client,
      clientPhone: phone,
      city,
      material,
      color,
      sizes,
      totalPairs
    });

    // Reset fields
    setOrderId('');
    setClient('');
    setPhone('');
    setCity('');
    setMaterial('');
    setColor('');
    setSizes(SIZES.reduce((acc, size) => ({ ...acc, [size]: 0 }), {}));
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px] max-h-[90vh] overflow-hidden flex flex-col bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Nueva Orden de Producción</DialogTitle>
          <DialogDescription>Detalla los materiales y numeración del lote.</DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="flex-1 px-1">
          <form id="order-form" onSubmit={handleSubmit} className="space-y-6 pb-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label htmlFor="orderId">ID de Orden</Label>
                <Input id="orderId" required value={orderId} onChange={e => setOrderId(e.target.value)} placeholder="ORD-001" className="bg-secondary/50" />
              </div>
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label htmlFor="city">Ciudad</Label>
                <Input id="city" value={city} onChange={e => setCity(e.target.value)} placeholder="Bucaramanga" className="bg-secondary/50" />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="client">Cliente</Label>
                <Input id="client" required value={client} onChange={e => setClient(e.target.value)} placeholder="Nombre completo" className="bg-secondary/50" />
              </div>
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label htmlFor="phone">Teléfono</Label>
                <Input id="phone" value={phone} onChange={e => setPhone(e.target.value)} placeholder="300 123 4567" className="bg-secondary/50" />
              </div>
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label htmlFor="material">Material</Label>
                <Input id="material" value={material} onChange={e => setMaterial(e.target.value)} placeholder="Cuero, Sintético..." className="bg-secondary/50" />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="color">Color / Referencia</Label>
                <Input id="color" value={color} onChange={e => setColor(e.target.value)} placeholder="Negro Mate / Ref: 2024" className="bg-secondary/50" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Numeración</Label>
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">Total: {totalPairs} pares</span>
              </div>
              <Separator className="bg-border/50" />
              <div className="grid grid-cols-3 gap-3">
                {SIZES.map(size => (
                  <div key={size} className="space-y-1">
                    <Label htmlFor={`size-${size}`} className="text-[10px] font-bold block text-center">Talla {size}</Label>
                    <Input 
                      id={`size-${size}`} 
                      type="number" 
                      min="0"
                      value={sizes[size]} 
                      onChange={e => handleSizeChange(size, e.target.value)}
                      className="h-8 bg-secondary/50 text-center text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          </form>
        </ScrollArea>

        <DialogFooter className="pt-4 border-t border-border mt-2">
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button form="order-form" type="submit" className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">Crear Orden</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
