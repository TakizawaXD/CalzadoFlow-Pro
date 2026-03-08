# CalzadoFlow Pro | Zapatería El Camino

Sistema industrial de control de producción en tiempo real diseñado específicamente para talleres de calzado. Optimizado para dispositivos móviles y gestión en planta.

## 🚀 Características Principales

### 🏭 Gestión de Producción Industrial
- **Tablero Kanban de 8 Etapas**: Control visual del flujo desde 'Almacén' hasta 'Finalizado' (Corte, Desbaste, Armado, Guarnición, Soladura, Emplantillado).
- **Ficha Técnica Detallada**: Registro de materiales, colores/referencias y observaciones de taller.
- **Curva de Numeración**: Control exacto de pares por talla (34 a 42).
- **Tickets de Producción**: Generación de boletas de impresión para operarios en taller.

### 👤 CRM de Clientes
- **Información Completa**: Registro de NIT/Cédula, teléfono, email, dirección de entrega y ciudad destino.
- **Trazabilidad**: Historial de órdenes por cliente y estado de entrega.

### 🤖 Inteligencia Artificial (Genkit)
- **Resumen Automático**: Generación de informes de progreso mediante IA (Gemini) para entender rápidamente el estado de un lote complejo.

### 📱 Experiencia de Usuario (UX)
- **Diseño Mobile-First**: Uso de cajones laterales (Sheets) para una navegación fluida en teléfonos móviles.
- **Persistencia Real-Time**: Sincronización instantánea entre múltiples dispositivos mediante Firebase Firestore.
- **Seguridad**: Acceso controlado y confirmación de eliminación de registros.

## 🛠️ Stack Tecnológico

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
- **Componentes UI**: [ShadCN UI](https://ui.shadcn.com/)
- **Base de Datos**: [Firebase Firestore](https://firebase.google.com/docs/firestore)
- **Autenticación**: [Firebase Auth](https://firebase.google.com/docs/auth)
- **IA Generativa**: [Genkit](https://genkit.dev/) + Google Gemini

## 📋 Estructura de Datos (Firestore)

El sistema utiliza una colección principal `production_orders` con la siguiente estructura:

```json
{
  "orderId": "ORD-001",
  "clientName": "Nombre Cliente",
  "clientNit": "NIT Fiscal",
  "clientPhone": "3001234567",
  "material": "Cuero Nobuck",
  "color": "Marrón Café",
  "stage": "Corte",
  "totalPairs": 12,
  "sizes": { "34": 2, "35": 4, ... },
  "creationDate": "ISO-8601-TIMESTAMP"
}
```

## ⚙️ Configuración

### Requisitos Previos
- Node.js 20+
- Cuenta en Firebase Console
- API Key de Google Gemini

### Instalación
1. Clona el repositorio.
2. Crea un archivo `.env` en la raíz con:
   ```env
   GEMINI_API_KEY=tu_clave_aqui
   ```
3. Ejecuta `npm install` y luego `npm run dev`.

## 📜 Licencia
Propiedad de **Zapatería El Camino**. Sistema de Control Industrial Interno.
