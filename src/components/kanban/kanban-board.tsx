
"use client"

import { ProductionOrder, PRODUCTION_STAGES, STAGE_CHIP_COLORS } from '@/app/lib/types';
import { OrderCard } from './order-card';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

interface KanbanBoardProps {
  orders: ProductionOrder[];
  onMove: (id: string) => void;
  onPrint: (order: ProductionOrder) => void;
  onViewDetails: (order: ProductionOrder) => void;
}

export function KanbanBoard({ orders, onMove, onPrint, onViewDetails }: KanbanBoardProps) {
  return (
    <div className="relative w-full">
      <ScrollArea className="w-full pb-6">
        <div className="flex gap-6 min-h-[600px] px-2">
          {PRODUCTION_STAGES.map((stage) => {
            const stageOrders = orders.filter((o) => o.stage === stage);
            return (
              <div key={stage} className="kanban-column flex flex-col gap-4">
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-sm tracking-tight">{stage}</h2>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${STAGE_CHIP_COLORS[stage]}`}>
                      {stageOrders.length}
                    </span>
                  </div>
                </div>
                
                <div className="flex-1 bg-secondary/10 rounded-xl p-3 border border-border/40 overflow-y-auto">
                  {stageOrders.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center opacity-30 py-20 border-2 border-dashed border-border rounded-lg">
                      <span className="text-xs font-medium uppercase tracking-widest">Sin órdenes</span>
                    </div>
                  ) : (
                    stageOrders.map((order) => (
                      <OrderCard 
                        key={order.id} 
                        order={order} 
                        onMove={onMove} 
                        onPrint={onPrint} 
                        onViewDetails={onViewDetails}
                      />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" className="bg-transparent" />
      </ScrollArea>
    </div>
  );
}
