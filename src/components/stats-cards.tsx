"use client"

import { Card, CardContent } from '@/components/ui/card';
import { Package, Layers } from 'lucide-react';

interface StatsProps {
  activeOrders: number;
  totalPairs: number;
}

export function StatsCards({ activeOrders, totalPairs }: StatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="bg-card border-border/50 shadow-sm overflow-hidden relative group">
        <div className="absolute right-[-10%] top-[-20%] opacity-[0.03] group-hover:scale-110 transition-transform duration-500">
           <Package size={140} />
        </div>
        <CardContent className="p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
            <Layers className="text-primary" size={24} />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Órdenes Activas</p>
            <h3 className="text-3xl font-bold">{activeOrders}</h3>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border/50 shadow-sm overflow-hidden relative group">
        <div className="absolute right-[-10%] top-[-20%] opacity-[0.03] group-hover:scale-110 transition-transform duration-500">
           <Package size={140} />
        </div>
        <CardContent className="p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center border border-accent/20">
            <Package className="text-accent" size={24} />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total Pares en Producción</p>
            <h3 className="text-3xl font-bold">{totalPairs}</h3>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
