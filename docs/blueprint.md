# **App Name**: CalzadoFlow Pro

## Core Features:

- Secure Access & User Management: Implementation of an administrator login system with predefined credentials ('admin' / '1234') to secure and manage application access for production personnel.
- New Production Order Creation: A modal interface for inputting new production orders, capturing order ID, client information, city, and precise quantities for each shoe size (34-42) with automatic total pair calculation, persisted in the database.
- Interactive Production Kanban Board: A visually intuitive, horizontal-scrolling Kanban board that organizes and displays production stages (Almacén, Corte, Desbaste, Armado, Guarnición, Soladura, Emplantillado, Finalizado), each with a unique identifier color and real-time order counter.
- Detailed Order Cards & Actions: Individual production order cards within the Kanban stages, showing essential details such as Order ID, Client, City, Creation Date, lot sizing (only for sizes with pairs), and total pairs. Includes actions to advance orders to the next stage and a visual indicator for completed orders ('Orden terminada').
- Real-time Production Analytics: A dashboard panel providing key performance indicators like the number of active orders and the total pairs currently in production, automatically updating to reflect changes in the workflow.
- AI Product Description Assistant Tool: A generative AI tool that suggests detailed product descriptions based on user inputs, assisting in completing the 'Descripción del Producto' field within new orders for consistency and efficiency.
- Printable Order Form Generation: Functionality to generate a clean, paper-optimized printout of each production order, replicating the provided paper design with company details, order specifics, client info, lot sizing table, and total pairs.

## Style Guidelines:

- Overall color scheme is dark, reflecting a professional and industrial aesthetic, chosen to prioritize user comfort during extended use in varied lighting conditions, while emphasizing data clarity.
- Primary Color (Actions/Highlights): A rich and professional indigo (#5C66E0) serves as the primary color for interactive elements, buttons, and crucial highlights. This hue signals functionality and importance while maintaining a modern, deep tone.
- Background Color: A very dark, subtle blue-black (#1D1E22) provides a sophisticated and calming backdrop, reducing eye strain and allowing content to stand out effectively.
- Accent Color (Contrast/Indicators): A vibrant, clear sky blue (#45B8ED) is used for contrasting elements, status indicators, and subtle alerts to draw immediate attention without disrupting the professional dark theme.
- Headline and body font: 'Inter' (sans-serif) will be used throughout the application. Its modern, highly readable, and neutral characteristics are well-suited for displaying both numerical data and text in an industrial management context.
- Utilize clean, modern line icons that visually represent industrial processes, factory operations, and management actions, contributing to a professional and intuitive user experience.
- Responsive, mobile-first design leveraging soft shadows, distinct cards with rounded corners, and clear spacing to enhance readability and tactile interaction across all devices, with special attention to horizontal scrolling for the Kanban board on mobile.
- Incorporate light and purposeful animations for UI transitions, such as card movements, modal appearances, and data updates, to provide visual feedback and a fluid user experience without being distracting.