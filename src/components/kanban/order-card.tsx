
"use client"

import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProductionOrder, STAGE_COLORS } from '@/app/lib/types';
import { Printer, ArrowRight, CheckCircle2, MapPin, Calendar, Sparkles, User, Package, Palette, Info } from 'lucide-react';
import { orderProgressSummary } from '@/ai/flows/order-progress-summary';
import { Badge } from '@/components/ui/badge';

interface OrderCardProps {
  order: ProductionOrder;
  onMove: (id: string) => void;
  onPrint: (order: ProductionOrder) => void;
  onViewDetails?: (order: ProductionOrder) => void;
}

export function OrderCard({ order, onMove, onPrint, onViewDetails }: OrderCardProps) {
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const activeSizes = Object.entries(order.sizes).filter(([_, qty]) => qty > 0);

  const handleAiSummary = async (e: React.MouseEvent) => {
    e.stopPropagation();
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
    <Card 
      className={`group bg-card hover:bg-card/90 transition-all border-l-4 ${STAGE_COLORS[order.stage]} shadow-md mb-4 cursor-pointer overflow-hidden border-border/40`}
      onClick={() => onViewDetails?.(order)}
    >
      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start mb-1">
          <span className="text-xs font-bold text-primary tracking-wider uppercase">#{order.orderId}</span>
          <span className="text-[10px] text-muted-foreground flex items-center">
            <Calendar className="w-3 h-3 mr-1" />
            {new Date(order.creationDate).toLocaleDateString()}
          </span>
        </div>
        <h3 className="font-semibold text-base leading-tight truncate flex items-center gap-2">
          {order.clientName}
          {order.observations && <Info className="w-3 h-3 text-amber-500 shrink-0" />}
        </h3>
        <div className="flex items-center text-[10px] text-muted-foreground mt-1">
          <MapPin className="w-2.5 h-2.5 mr-1" />
          {order.city}
        </div>
      </CardHeader>
      
      <CardContent className="p-4 py-2 space-y-3">
        <div className="flex flex-wrap gap-2">
          {order.material && (
            <Badge variant="secondary" className="text-[9px] h-4 px-1.5 font-normal">
              <Package className="w-2 h-2 mr-1" /> {order.material}
            </Badge>
          )}
          {order.color && (
            <Badge variant="outline" className="text-[9px] h-4 px-1.5 font-normal">
              <Palette className="w-2 h-2 mr-1" /> {order.color}
            </Badge>
          )}
        </div>

        <div className="flex justify-between items-center bg-primary/5 rounded-lg p-2 border border-primary/10">
          <span className="text-[10px] font-medium uppercase tracking-wider">Total</span>
          <span className="text-xs font-bold text-primary">{order.totalPairs} Pares</span>
        </div>

        {aiSummary && (
          <div className="mt-2 p-2 bg-accent/5 rounded-md border border-accent/10">
            <p className="text-[10px] leading-relaxed italic text-accent-foreground/90">{aiSummary}</p>
          </div>
        )}
      </CardContent>

      <CardFooter className="p-4 pt-2 flex flex-col gap-2" onClick={(e) => e.stopPropagation()}>
        <div className="flex gap-2 w-full">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 h-8 text-[10px]"
            onClick={(e) => { e.stopPropagation(); onPrint(order); }}
          >
            <Printer className="w-3 h-3 mr-1" /> Ticket
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex-1 h-8 text-[10px]"
            onClick={handleAiSummary}
            disabled={loadingAi}
          >
            <Sparkles className={`w-3 h-3 mr-1 ${loadingAi ? 'animate-pulse text-accent' : 'text-accent'}`} /> 
            IA
          </Button>
        </div>
        
        {order.stage === 'Finalizado' ? (
          <div className="w-full py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md flex items-center justify-center text-[10px] font-bold uppercase tracking-widest">
            <CheckCircle2 className="w-3.5 h-3.5 mr-2" /> Terminado
          </div>
        ) : (
          <Button 
            size="sm" 
            className="w-full bg-primary hover:bg-primary/90 text-white h-8 text-xs font-medium"
            onClick={(e) => { e.stopPropagation(); onMove(order.id); }}
          >
            Avanzar <ArrowRight className="ml-2 w-3.5 h-3.5" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
