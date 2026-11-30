# ABHMS v2.0 — Owner Administration Dashboard

**Live Demo:** [https://jamesvillota25.github.io/rentalpro-ABHMS-v2.0/](https://jamesvillota25.github.io/rentalpro-ABHMS-v2.0/)

## 1. Project Overview
This repository contains the frontend UI/UX mockup for the **Owner Administration Dashboard** of the Apartment & Boarding House Management System (ABHMS) v2.0. 

The interface is engineered as a cloud-hosted, responsive web application tailored for property owners to manage rooms, tenants, rental agreements, financial collections, utility billing, and maintenance operations. This repository serves as the definitive visual and functional prototype prior to backend integration and the development of the Potential Client and Tenant portals.

## 2. Architecture & Technical Stack
The application utilizes a modern, component-driven frontend architecture designed for seamless future integration with a Spring Boot backend.

*   **Framework:** React 18+ with TypeScript
*   **Build Tool:** Vite
*   **Styling:** Tailwind CSS (Custom design tokens applied)
*   **Icons:** Lucide React
*   **State Management:** React Context API + `useReducer` (Simulates backend state mutations and financial workflows locally)

## 3. Design Directives
The UI strictly adheres to a professional, restrained administrative aesthetic. 
*   **Visual Principles:** Simple, minimal, direct, and functional.
*   **Constraints:** No gradients, no glassmorphism, no excessive shadows, no decorative illustrations, and no oversized rounded cards.
*   **Typography & Color:** High-contrast dark charcoal text on white/light gray surfaces. Semantic colors are strictly reserved for state indication (Green = Confirmed/Success, Red = Overdue/Critical, Amber = Pending/Warning).

## 4. Core Modules Implemented
The mockup encompasses the complete administrative workflow:

*   **Overview:** Dashboard with real-time operational and financial metrics.
*   **Property Management:** Room inventory, application processing, reservations, and tenant lifecycle management.
*   **Financial Management:** Rent & Payments (with manual cash recording and QR verification workflows), Cash Collection Register, Utility Billing, Expenses, and Financial Reports.
*   **Operations:** Maintenance request tracking, centralized document management, and tenant announcements.
*   **System:** Administrative settings, utility rate configuration, and security preferences.

## 5. Local Development Setup

### Prerequisites
*   Node.js (v18 or higher)
*   npm or yarn

### Installation & Execution
1. Clone the repository:
   ```bash
   git clone https://github.com/jamesvillota25/rentalpro-ABHMS-v2.0.git
   cd rentalpro-ABHMS-v2.0
