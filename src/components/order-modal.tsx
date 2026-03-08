
"use client"

import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { ProductionOrder } from '@/app/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ClipboardList, User, Ruler, MapPin, Phone, Mail } from 'lucide-react';

interface OrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (order: Omit<ProductionOrder, 'id' | 'creationDate' | 'stage'>) => void;
}

const SIZES = ['34', '35', '36', '37', '38', '39', '40', '41', '42'];

export function OrderModal({ open, onOpenChange, onSubmit }: OrderModalProps) {
  const [orderId, setOrderId] = useState('');
  const [client, setClient] = useState('');
  const [nit, setNit] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [material, setMaterial] = useState('');
  const [color, setColor] = useState('');
  const [observations, setObservations] = useState('');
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
      clientNit: nit,
      clientPhone: phone,
      clientEmail: email,
      clientAddress: address,
      city,
      material,
      color,
      sizes,
      totalPairs,
      observations
    });

    // Reset fields
    setOrderId('');
    setClient('');
    setNit('');
    setPhone('');
    setEmail('');
    setAddress('');
    setCity('');
    setMaterial('');
    setColor('');
    setObservations('');
    setSizes(SIZES.reduce((acc, size) => ({ ...acc, [size]: 0 }), {}));
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-[500px] flex flex-col p-0 bg-card border-l border-border">
        <SheetHeader className="p-6 pb-2">
          <SheetTitle className="text-2xl font-bold flex items-center gap-2">
            <ClipboardList className="text-primary w-6 h-6" /> Nueva Orden
          </SheetTitle>
          <SheetDescription>Registra un nuevo lote de producción industrial.</SheetDescription>
        </SheetHeader>
        
        <ScrollArea className="flex-1 px-6">
          <form id="order-form" onSubmit={handleSubmit} className="space-y-8 pb-10">
            {/* Sección: Datos del Lote */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <ClipboardList className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-widest">Especificaciones del Lote</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="orderId">ID de Orden</Label>
                  <Input id="orderId" required value={orderId} onChange={e => setOrderId(e.target.value)} placeholder="ORD-001" className="bg-secondary/30" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="material">Material Principal</Label>
                  <Input id="material" value={material} onChange={e => setMaterial(e.target.value)} placeholder="Cuero, Nobuck..." className="bg-secondary/30" />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="color">Color / Referencia Técnica</Label>
                  <Input id="color" value={color} onChange={e => setColor(e.target.value)} placeholder="Ej: Negro Mate / Ref: 2024-X" className="bg-secondary/30" />
                </div>
              </div>
            </div>

            <Separator className="bg-border/30" />

            {/* Sección: Datos del Cliente */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <User className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-widest">Información del Cliente</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="client">Cliente / Empresa</Label>
                  <Input id="client" required value={client} onChange={e => setClient(e.target.value)} placeholder="Nombre completo" className="bg-secondary/30" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nit">NIT / Cédula</Label>
                  <Input id="nit" value={nit} onChange={e => setNit(e.target.value)} placeholder="ID Fiscal" className="bg-secondary/30" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono de Contacto</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input id="phone" value={phone} onChange={e => setPhone(e.target.value)} placeholder="300..." className="pl-9 bg-secondary/30" />
                  </div>
                </div>
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="cliente@ejemplo.com" className="pl-9 bg-secondary/30" />
                  </div>
                </div>
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="address">Dirección de Entrega</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input id="address" value={address} onChange={e => setAddress(e.target.value)} placeholder="Calle..." className="pl-9 bg-secondary/30" />
                  </div>
                </div>
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="city">Ciudad</Label>
                  <Input id="city" value={city} onChange={e => setCity(e.target.value)} placeholder="Ciudad de destino" className="bg-secondary/30" />
                </div>
              </div>
            </div>

            <Separator className="bg-border/30" />

            {/* Sección: Curva de Tallas */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary">
                  <Ruler className="w-4 h-4" />
                  <h3 className="text-xs font-bold uppercase tracking-widest">Curva de Numeración</h3>
                </div>
                <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                  {totalPairs} Pares Totales
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {SIZES.map(size => (
                  <div key={size} className="space-y-1">
                    <Label htmlFor={`size-${size}`} className="text-[10px] font-bold block text-center uppercase text-muted-foreground">Talla {size}</Label>
                    <Input 
                      id={`size-${size}`} 
                      type="number" 
                      min="0"
                      value={sizes[size]} 
                      onChange={e => handleSizeChange(size, e.target.value)}
                      className="h-10 bg-secondary/30 text-center font-bold"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="observations">Observaciones de Taller</Label>
              <Textarea 
                id="observations" 
                value={observations} 
                onChange={e => setObservations(e.target.value)} 
                placeholder="Indica detalles sobre el empaque, cordones, plantillas o requisitos especiales..."
                className="bg-secondary/30 min-h-[120px] text-sm italic"
              />
            </div>
          </form>
        </ScrollArea>

        <SheetFooter className="p-6 border-t border-border bg-card/80 backdrop-blur-sm sticky bottom-0">
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} className="flex-1">Cancelar</Button>
          <Button form="order-form" type="submit" className="flex-1 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">Registrar Lote</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
