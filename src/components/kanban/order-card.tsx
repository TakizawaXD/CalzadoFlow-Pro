
"use client"

import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProductionOrder, STAGE_COLORS } from '@/app/lib/types';
import { Printer, ArrowRight, CheckCircle2, MapPin, Calendar, Sparkles, Phone, Package, Palette, User, Mail, Info } from 'lucide-react';
import { orderProgressSummary } from '@/ai/flows/order-progress-summary';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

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
    <Card className={`group bg-card hover:bg-card/80 transition-all border-l-4 ${STAGE_COLORS[order.stage]} shadow-md mb-4 overflow-hidden`}>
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
          {order.observations && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-3 h-3 text-amber-500" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-xs max-w-[200px]">{order.observations}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </h3>
        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
          {order.clientNit && (
            <div className="flex items-center text-[10px] text-muted-foreground">
              <User className="w-2.5 h-2.5 mr-1" />
              NIT: {order.clientNit}
            </div>
          )}
          <div className="flex items-center text-[10px] text-muted-foreground">
            <MapPin className="w-2.5 h-2.5 mr-1" />
            {order.city}
          </div>
          {order.clientPhone && (
            <div className="flex items-center text-[10px] text-muted-foreground">
              <Phone className="w-2.5 h-2.5 mr-1" />
              {order.clientPhone}
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="p-4 py-2 space-y-3">
        {(order.material || order.color) && (
          <div className="flex gap-2">
            {order.material && (
              <Badge variant="secondary" className="text-[9px] h-4 px-1.5 font-normal flex items-center gap-1">
                <Package className="w-2 h-2" /> {order.material}
              </Badge>
            )}
            {order.color && (
              <Badge variant="outline" className="text-[9px] h-4 px-1.5 font-normal flex items-center gap-1">
                <Palette className="w-2 h-2" /> {order.color}
              </Badge>
            )}
          </div>
        )}

        <div className="grid grid-cols-4 sm:grid-cols-5 gap-1">
          {activeSizes.map(([size, qty]) => (
            <div key={size} className="flex flex-col items-center bg-secondary/30 rounded p-1 border border-border/30">
              <span className="text-[9px] text-muted-foreground">T{size}</span>
              <span className="text-[10px] font-bold">{qty}</span>
            </div>
          ))}
        </div>
        
        <div className="flex justify-between items-center bg-primary/5 rounded-lg p-2 border border-primary/10">
          <span className="text-[10px] font-medium uppercase tracking-wider">Total Pares</span>
          <span className="text-xs font-bold text-primary">{order.totalPairs}</span>
        </div>

        {aiSummary && (
          <div className="mt-2 p-2 bg-accent/5 rounded-md border border-accent/10">
            <p className="text-[10px] leading-relaxed italic text-accent-foreground/90">{aiSummary}</p>
          </div>
        )}
      </CardContent>

      <CardFooter className="p-4 pt-2 flex flex-col gap-2">
        <div className="flex gap-2 w-full">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 h-8 text-[10px]"
            onClick={() => onPrint(order)}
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
            onClick={() => onMove(order.id)}
          >
            Avanzar <ArrowRight className="ml-2 w-3.5 h-3.5" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
