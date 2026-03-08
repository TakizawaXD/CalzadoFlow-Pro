
"use client"

import { ProductionOrder, STAGE_CHIP_COLORS } from '@/app/lib/types';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, User, Package, Palette, Printer, Calendar, FileText, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface OrderDetailsSheetProps {
  order: ProductionOrder | null;
  onOpenChange: (open: boolean) => void;
  onPrint: (order: ProductionOrder) => void;
  onDelete: (id: string) => void;
}

export function OrderDetailsSheet({ order, onOpenChange, onPrint, onDelete }: OrderDetailsSheetProps) {
  if (!order) return null;

  return (
    <Sheet open={!!order} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-[500px] flex flex-col p-0 bg-card border-l border-border">
        <SheetHeader className="p-6 bg-secondary/20 border-b border-border">
          <div className="flex justify-between items-start mb-2">
            <Badge className={STAGE_CHIP_COLORS[order.stage]}>
              {order.stage}
            </Badge>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground flex items-center">
                <Calendar className="w-3 h-3 mr-1" />
                {new Date(order.creationDate).toLocaleDateString()}
              </span>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>¿Eliminar Orden de Producción?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Esta acción es permanente y eliminará la Orden #{order.orderId} del sistema. Esta información no se puede recuperar.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction 
                      onClick={() => onDelete(order.id)}
                      className="bg-destructive hover:bg-destructive/90"
                    >
                      Eliminar permanentemente
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
          <SheetTitle className="text-2xl font-bold tracking-tight">
            Orden #{order.orderId}
          </SheetTitle>
          <SheetDescription className="text-primary font-medium">
            {order.clientName}
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 px-6">
          <div className="py-6 space-y-8">
            {/* Especificaciones Técnicas */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Package className="w-3 h-3" /> Ficha Técnica
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-secondary/30 p-3 rounded-lg border border-border/50">
                  <p className="text-[10px] uppercase text-muted-foreground mb-1">Material</p>
                  <p className="text-sm font-semibold">{order.material || 'N/A'}</p>
                </div>
                <div className="bg-secondary/30 p-3 rounded-lg border border-border/50">
                  <p className="text-[10px] uppercase text-muted-foreground mb-1">Color / Ref</p>
                  <p className="text-sm font-semibold">{order.color || 'N/A'}</p>
                </div>
              </div>
            </div>

            <Separator className="bg-border/50" />

            {/* Información del Cliente */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <User className="w-3 h-3" /> Información del Cliente
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <FileText className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-muted-foreground">NIT/ID:</span>
                  <span className="font-medium">{order.clientNit || 'No registrado'}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-muted-foreground">Teléfono:</span>
                  <span className="font-medium">{order.clientPhone || 'No registrado'}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium">{order.clientEmail || 'No registrado'}</span>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">Destino:</span>
                    <p className="font-medium leading-tight">{order.clientAddress}</p>
                    <p className="text-xs text-muted-foreground">{order.city}</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator className="bg-border/50" />

            {/* Curva de Tallas */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Curva de Tallas</h3>
                <Badge variant="outline" className="text-primary font-bold">Total: {order.totalPairs} Pares</Badge>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {Object.entries(order.sizes).map(([size, qty]) => (
                  <div key={size} className={`flex flex-col items-center p-2 rounded-md border ${qty > 0 ? 'bg-primary/5 border-primary/20' : 'bg-secondary/20 border-border/30 opacity-40'}`}>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">T{size}</span>
                    <span className="text-sm font-bold">{qty}</span>
                  </div>
                ))}
              </div>
            </div>

            {order.observations && (
              <div className="bg-amber-500/5 border border-amber-500/20 p-4 rounded-xl space-y-2">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-amber-500">Observaciones Especiales</h3>
                <p className="text-xs leading-relaxed italic text-amber-200/80">{order.observations}</p>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-6 border-t border-border bg-card/80 backdrop-blur-sm">
          <Button onClick={() => onPrint(order)} className="w-full gap-2 shadow-lg shadow-primary/20">
            <Printer className="w-4 h-4" /> Generar Ticket de Producción
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
