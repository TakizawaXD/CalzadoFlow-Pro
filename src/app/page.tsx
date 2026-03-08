
"use client"

import { useState } from 'react';
import { useOrders } from '@/hooks/use-orders';
import { AuthGuard } from '@/components/auth-guard';
import { KanbanBoard } from '@/components/kanban/kanban-board';
import { OrderModal } from '@/components/order-modal';
import { OrderDetailsSheet } from '@/components/order-details-sheet';
import { StatsCards } from '@/components/stats-cards';
import { Button } from '@/components/ui/button';
import { Plus, Footprints, LogOut, Loader2 } from 'lucide-react';
import { ProductionOrder } from './lib/types';
import { PrintView } from '@/components/print-view';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';

export default function ProductionApp() {
  return (
    <FirebaseClientProvider>
      <AuthGuard>
        <AppContent />
      </AuthGuard>
    </FirebaseClientProvider>
  );
}

function AppContent() {
  const { orders, addOrder, moveOrder, deleteOrder, stats, isLoaded } = useOrders();
  const auth = useAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [detailsOrder, setDetailsOrder] = useState<ProductionOrder | null>(null);
  const [printingOrder, setPrintingOrder] = useState<ProductionOrder | null>(null);

  const handlePrint = (order: ProductionOrder) => {
    setPrintingOrder(order);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handleLogout = async () => {
    await signOut(auth);
    window.location.reload();
  };

  const handleDelete = (id: string) => {
    deleteOrder(id);
    setDetailsOrder(null);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col no-print bg-background/95">
      {/* Header - Optimizado para móvil */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <Footprints className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-sm sm:text-lg font-bold tracking-tight leading-none">Zapatería El Camino</h1>
              <p className="text-[8px] sm:text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground mt-1">Control Industrial</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              onClick={() => setModalOpen(true)}
              size="sm"
              className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 rounded-full h-9 px-3 sm:px-6"
            >
              <Plus className="mr-0 sm:mr-2 h-4 w-4" /> <span className="hidden sm:inline text-sm">Nueva Orden</span>
            </Button>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="text-muted-foreground hover:text-destructive h-9 w-9">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="flex-1 container mx-auto px-4 py-6 space-y-6">
        <section>
          <StatsCards activeOrders={stats.activeOrders} totalPairs={stats.totalPairs} />
        </section>

        <section className="flex-1 flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Flujo de Trabajo en Planta</h2>
          </div>
          <div className="flex-1">
            <KanbanBoard 
              orders={orders} 
              onMove={moveOrder} 
              onPrint={handlePrint} 
              onViewDetails={setDetailsOrder}
            />
          </div>
        </section>
      </main>

      {/* Cajones Laterales (Sheets) */}
      <OrderModal 
        open={modalOpen} 
        onOpenChange={setModalOpen} 
        onSubmit={addOrder} 
      />
      
      <OrderDetailsSheet 
        order={detailsOrder} 
        onOpenChange={(open) => !open && setDetailsOrder(null)} 
        onPrint={handlePrint}
        onDelete={handleDelete}
      />

      <PrintView order={printingOrder} />
      <Toaster />
    </div>
  );
}
