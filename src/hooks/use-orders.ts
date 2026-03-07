"use client"

import { useState, useEffect } from 'react';
import { ProductionOrder, ProductionStage, PRODUCTION_STAGES } from '@/app/lib/types';

const STORAGE_KEY = 'calzado_flow_orders';

export function useOrders() {
  const [orders, setOrders] = useState<ProductionOrder[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setOrders(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse orders", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    }
  }, [orders, isLoaded]);

  const addOrder = (newOrder: Omit<ProductionOrder, 'id' | 'creationDate' | 'stage'>) => {
    const order: ProductionOrder = {
      ...newOrder,
      id: Math.random().toString(36).substr(2, 9),
      creationDate: new Date().toISOString(),
      stage: 'Almacén'
    };
    setOrders(prev => [order, ...prev]);
  };

  const moveOrder = (id: string) => {
    setOrders(prev => prev.map(order => {
      if (order.id === id) {
        const currentIndex = PRODUCTION_STAGES.indexOf(order.stage);
        if (currentIndex < PRODUCTION_STAGES.length - 1) {
          return { ...order, stage: PRODUCTION_STAGES[currentIndex + 1] };
        }
      }
      return order;
    }));
  };

  const deleteOrder = (id: string) => {
    setOrders(prev => prev.filter(o => o.id !== id));
  };

  const stats = {
    activeOrders: orders.length,
    totalPairs: orders.reduce((sum, order) => sum + order.totalPairs, 0)
  };

  return { orders, addOrder, moveOrder, deleteOrder, stats, isLoaded };
}
