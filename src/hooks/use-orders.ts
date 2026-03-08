
"use client"

import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { addDocumentNonBlocking, updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { ProductionOrder, PRODUCTION_STAGES } from '@/app/lib/types';

export function useOrders() {
  const db = useFirestore();

  const ordersQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'production_orders'), orderBy('creationDate', 'desc'));
  }, [db]);

  const { data: ordersData, isLoading } = useCollection<ProductionOrder>(ordersQuery);

  const orders = ordersData || [];

  const addOrder = (newOrder: Omit<ProductionOrder, 'id' | 'creationDate' | 'stage'>) => {
    if (!db) return;
    const colRef = collection(db, 'production_orders');
    const orderData = {
      ...newOrder,
      creationDate: new Date().toISOString(),
      stage: 'Almacén'
    };
    addDocumentNonBlocking(colRef, orderData);
  };

  const moveOrder = (id: string) => {
    if (!db) return;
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
    if (!db) return;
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
    isLoaded: !isLoading 
  };
}
