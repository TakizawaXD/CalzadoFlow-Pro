
"use client"

import { ProductionOrder } from '@/app/lib/types';

export function PrintView({ order }: { order: ProductionOrder | null }) {
  if (!order) return null;

  return (
    <div className="print-only p-8 bg-white text-black font-sans">
      <div className="border-b-4 border-black pb-4 mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold uppercase tracking-tight">ZAPATERÍA EL CAMINO</h1>
          <p className="text-sm font-medium">ORDEN DE PRODUCCIÓN INDUSTRIAL</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold">LOTE #{order.orderId}</p>
          <p className="text-xs">{new Date(order.creationDate).toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-4 mb-8">
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase text-gray-500">CLIENTE / EMPRESA</label>
          <p className="text-lg font-bold border-b border-gray-300 pb-1">{order.clientName}</p>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase text-gray-500">NIT / CÉDULA</label>
          <p className="text-lg font-bold border-b border-gray-300 pb-1">{order.clientNit || 'N/A'}</p>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase text-gray-500">TELÉFONO</label>
          <p className="text-lg font-bold border-b border-gray-300 pb-1">{order.clientPhone || 'N/A'}</p>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase text-gray-500">CIUDAD / DESTINO</label>
          <p className="text-lg font-bold border-b border-gray-300 pb-1">{order.city || 'N/A'}</p>
        </div>
        <div className="space-y-1 col-span-2">
          <label className="text-[10px] font-bold uppercase text-gray-500">DIRECCIÓN DE ENTREGA</label>
          <p className="text-md font-bold border-b border-gray-300 pb-1">{order.clientAddress || 'NO ESPECIFICADA'}</p>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase text-gray-500">MATERIAL</label>
          <p className="text-lg font-bold border-b border-gray-300 pb-1">{order.material || 'POR DEFINIR'}</p>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase text-gray-500">COLOR / REFERENCIA</label>
          <p className="text-lg font-bold border-b border-gray-300 pb-1">{order.color || 'N/A'}</p>
        </div>
      </div>

      {order.observations && (
        <div className="mb-8 p-4 bg-gray-50 border-2 border-dashed border-gray-200">
          <label className="text-[10px] font-bold uppercase text-gray-500 mb-1 block">OBSERVACIONES DE PRODUCCIÓN</label>
          <p className="text-sm italic">{order.observations}</p>
        </div>
      )}

      <div className="mb-10">
        <label className="text-[10px] font-bold uppercase text-gray-500 mb-2 block">NUMERACIÓN DEL LOTE (CURVA)</label>
        <table className="w-full border-collapse border-2 border-black">
          <thead>
            <tr className="bg-gray-100">
              {Object.keys(order.sizes).map(size => (
                <th key={size} className="border-2 border-black p-3 text-center text-sm font-bold">T{size}</th>
              ))}
              <th className="border-2 border-black p-3 text-center text-sm font-bold bg-black text-white">TOTAL</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              {Object.values(order.sizes).map((qty, i) => (
                <td key={i} className="border-2 border-black p-4 text-center text-xl font-bold">
                  {qty || '-'}
                </td>
              ))}
              <td className="border-2 border-black p-4 text-center text-2xl font-black bg-gray-50">
                {order.totalPairs}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-3 gap-4 h-32 mt-12">
        <div className="border border-black flex flex-col justify-end p-2 text-center">
          <div className="border-t border-black pt-1">
            <span className="text-[10px] font-bold uppercase">JEFE DE TALLER</span>
          </div>
        </div>
        <div className="border border-black flex flex-col justify-end p-2 text-center">
          <div className="border-t border-black pt-1">
            <span className="text-[10px] font-bold uppercase">OPERARIO EN TURNO</span>
          </div>
        </div>
        <div className="border border-black flex flex-col justify-end p-2 text-center">
          <div className="border-t border-black pt-1">
            <span className="text-[10px] font-bold uppercase">ALMACÉN / DESPACHO</span>
          </div>
        </div>
      </div>

      <footer className="mt-12 text-center text-[10px] text-gray-400 border-t border-gray-100 pt-4">
        Generado por Zapatería El Camino - CalzadoFlow Pro Management System
      </footer>
    </div>
  );
}
