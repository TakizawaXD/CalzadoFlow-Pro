"use client"

import { useState } from 'react';
import { useOrders } from '@/hooks/use-orders';
import { AuthGuard } from '@/components/auth-guard';
import { KanbanBoard } from '@/components/kanban/kanban-board';
import { OrderModal } from '@/components/order-modal';
import { StatsCards } from '@/components/stats-cards';
import { Button } from '@/components/ui/button';
import { Plus, Factory, LogOut } from 'lucide-react';
import { ProductionOrder } from './lib/types';
import { PrintView } from '@/components/print-view';
import { Toaster } from '@/components/ui/toaster';

export default function ProductionApp() {
  const { orders, addOrder, moveOrder, stats, isLoaded } = useOrders();
  const [modalOpen, setModalOpen] = useState(false);
  const [printingOrder, setPrintingOrder] = useState<ProductionOrder | null>(null);

  const handlePrint = (order: ProductionOrder) => {
    setPrintingOrder(order);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handleLogout = () => {
    localStorage.removeItem('calzado_flow_auth');
    window.location.reload();
  };

  if (!isLoaded) return null;

  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col no-print">
        {/* Header */}
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                <Factory className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">CalzadoFlow Pro</h1>
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground leading-none">Control de Producción</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button 
                onClick={() => setModalOpen(true)}
                className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 rounded-full px-6 h-11"
              >
                <Plus className="mr-2 h-5 w-5" /> Nueva Orden
              </Button>
              <Button variant="ghost" size="icon" onClick={handleLogout} className="text-muted-foreground hover:text-destructive">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 container mx-auto px-4 sm:px-6 py-8 space-y-8">
          <section>
            <StatsCards activeOrders={stats.activeOrders} totalPairs={stats.totalPairs} />
          </section>

          <section className="flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Flujo de Trabajo</h2>
            </div>
            <KanbanBoard 
              orders={orders} 
              onMove={moveOrder} 
              onPrint={handlePrint} 
            />
          </section>
        </main>
      </div>

      {/* Components outside the main flow */}
      <OrderModal 
        open={modalOpen} 
        onOpenChange={setModalOpen} 
        onSubmit={addOrder} 
      />
      <PrintView order={printingOrder} />
      <Toaster />
    </AuthGuard>
  );
}
