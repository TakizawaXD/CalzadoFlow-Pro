"use client"

import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { collection, doc, query, orderBy } from 'firebase/firestore';
import { addDocumentNonBlocking, updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { ProductionOrder, PRODUCTION_STAGES } from '@/app/lib/types';

export function useOrders() {
  const db = useFirestore();
  const { user } = useUser();

  const ordersQuery = useMemoFirebase(() => {
    // Solo realizamos la consulta si el usuario está autenticado y la DB lista
    if (!db || !user) return null;
    return query(collection(db, 'production_orders'), orderBy('creationDate', 'desc'));
  }, [db, user]);

  const { data: ordersData, isLoading } = useCollection<ProductionOrder>(ordersQuery);

  const orders = ordersData || [];

  const addOrder = (newOrder: Omit<ProductionOrder, 'id' | 'creationDate' | 'stage'>) => {
    if (!db || !user) return;
    const colRef = collection(db, 'production_orders');
    const orderData = {
      ...newOrder,
      creationDate: new Date().toISOString(),
      stage: 'Almacén',
      createdBy: user.uid // Rastreabilidad
    };
    addDocumentNonBlocking(colRef, orderData);
  };

  const moveOrder = (id: string) => {
    if (!db || !user) return;
    const order = orders.find(o => o.id === id);
    if (order) {
      const currentIndex = PRODUCTION_STAGES.indexOf(order.stage);
      if (currentIndex < PRODUCTION_STAGES.length - 1) {
        const docRef = doc(db, 'production_orders', id);
        updateDocumentNonBlocking(docRef, { 
          stage: PRODUCTION_STAGES[currentIndex + 1] 
        });
      }
    }
  };

  const deleteOrder = (id: string) => {
    if (!db || !user) return;
    const docRef = doc(db, 'production_orders', id);
    deleteDocumentNonBlocking(docRef);
  };

  const stats = {
    activeOrders: orders.length,
    totalPairs: orders.reduce((sum, order) => sum + (order.totalPairs || 0), 0)
  };

  return { 
    orders, 
    addOrder, 
    moveOrder, 
    deleteOrder, 
    stats, 
    isLoaded: !isLoading && !!user 
  };
}