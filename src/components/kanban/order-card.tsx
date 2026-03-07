"use client"

import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProductionOrder, STAGE_COLORS } from '@/app/lib/types';
import { Printer, ArrowRight, CheckCircle2, MapPin, Calendar, Sparkles } from 'lucide-react';
import { orderProgressSummary } from '@/ai/flows/order-progress-summary';
import { Badge } from '@/components/ui/badge';

interface OrderCardProps {
  order: ProductionOrder;
  onMove: (id: string) => void;
  onPrint: (order: ProductionOrder) => void;
}

export function OrderCard({ order, onMove, onPrint }: OrderCardProps) {
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const activeSizes = Object.entries(order.sizes).filter(([_, qty]) => qty > 0);

  const handleAiSummary = async () => {
    setLoadingAi(true);
    try {
      const result = await orderProgressSummary({
        orderId: order.orderId,
        clientName: order.clientName,
        creationDate: order.creationDate,
        currentStage: order.stage,
        totalPairs: order.totalPairs,
        sizes: order.sizes
      });
      setAiSummary(result.summary);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <Card className={`group bg-card hover:bg-card/80 transition-all border-l-4 ${STAGE_COLORS[order.stage]} shadow-md mb-4`}>
      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start mb-1">
          <span className="text-xs font-bold text-primary tracking-wider uppercase">#{order.orderId}</span>
          <span className="text-[10px] text-muted-foreground flex items-center">
            <Calendar className="w-3 h-3 mr-1" />
            {new Date(order.creationDate).toLocaleDateString()}
          </span>
        </div>
        <h3 className="font-semibold text-lg leading-tight">{order.clientName}</h3>
        <div className="flex items-center text-xs text-muted-foreground mt-1">
          <MapPin className="w-3 h-3 mr-1" />
          {order.city}
        </div>
      </CardHeader>
      <CardContent className="p-4 py-2">
        <div className="grid grid-cols-5 gap-1 mb-3">
          {activeSizes.map(([size, qty]) => (
            <div key={size} className="flex flex-col items-center bg-secondary/50 rounded p-1 border border-border/50">
              <span className="text-[10px] text-muted-foreground">T{size}</span>
              <span className="text-xs font-bold">{qty}</span>
            </div>
          ))}
        </div>
        
        <div className="flex justify-between items-center bg-primary/5 rounded-lg p-2 border border-primary/10">
          <span className="text-xs font-medium">Total Pares</span>
          <span className="text-sm font-bold text-primary">{order.totalPairs}</span>
        </div>

        {aiSummary && (
          <div className="mt-3 p-2 bg-accent/5 rounded-md border border-accent/10 relative">
            <p className="text-[11px] leading-relaxed italic text-accent-foreground/90">{aiSummary}</p>
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-2 flex flex-col gap-2">
        <div className="flex gap-2 w-full">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 h-8 text-[11px]"
            onClick={() => onPrint(order)}
          >
            <Printer className="w-3 h-3 mr-1" /> Imprimir
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex-1 h-8 text-[11px]"
            onClick={handleAiSummary}
            disabled={loadingAi}
          >
            <Sparkles className={`w-3 h-3 mr-1 ${loadingAi ? 'animate-pulse text-accent' : 'text-accent'}`} /> 
            {loadingAi ? 'Analizando...' : 'Resumen IA'}
          </Button>
        </div>
        
        {order.stage === 'Finalizado' ? (
          <div className="w-full py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md flex items-center justify-center text-xs font-bold uppercase tracking-widest">
            <CheckCircle2 className="w-4 h-4 mr-2" /> Orden Terminada
          </div>
        ) : (
          <Button 
            size="sm" 
            className="w-full bg-primary hover:bg-primary/90 text-white h-9 font-medium"
            onClick={() => onMove(order.id)}
          >
            Siguiente Etapa <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
