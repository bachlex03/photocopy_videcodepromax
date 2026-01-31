# Product Requirement Document (PRD)
## Project: Photocopy Videcodepromax

| Attribute | Details |
| :--- | :--- |
| **Document Version** | 1.0.0 |
| **Status** | Draft |
| **Date** | 2026-01-31 |
| **Target Audience** | Vietnamese Market (Students, Office Workers, Businesses) |
| **Business Model** | Service Showcase & Lead Generation (Non-Ecommerce) |

---

## 1. Executive Summary
**Photocopy Videcodepromax** is a modern web application designed to act as a digital storefront for a premium printing and photocopying business in Vietnam. Unlike traditional e-commerce sites, this platform focuses on **showcasing high-quality services and products**, providing detailed information, and driving customers to physical locations or direct communication channels (Zalo/Hotline) for quotes and orders.

The core philosophy is **"Visibility & Accessibility"**—making printing services easy to find, understand, and request for Vietnamese users.

## 2. Problem Statement
- **Current State**: Traditional printing shops often lack professional online presence. Customers struggle to find price lists, service details (paper types, binding options), or location information without visiting physically.
- **Solution**: A high-performance, aesthetically pleasing web app that details all services, showcases work quality, and simplifies the "Contact for Quote" process.

## 3. User Personas (Vietnam Context)

### 3.1. The University Student (Nguyen Van A)
- **Needs**: Cheap, fast photocopying for thesis/documents, soft cover binding.
- **Behavior**: Searches on mobile, checks prices, needs map direction to the nearest shop.
- **Pain Points**: Unclear pricing, unsure if shop is open.

### 3.2. The Corporate Admin (Ms. Linh)
- **Needs**: Bulk printing, invoices (hóa đơn đỏ), premium business cards, hard cover binding.
- **Behavior**: Compares quality, looks for reliability and delivery options.
- **Pain Points**: Need to call to confirm "can you do this specific thing?".

### 3.3. The Event Planner (Mr. Hung)
- **Needs**: Large format printing (Standee, Backdrop), urgent timeline.
- **Behavior**: Needs to see portfolio samples to trust color accuracy.
- **Pain Points**: Fear of low-quality print ruining the event.

## 4. Functional Requirements

### 4.1. Core Features (MVP)
1.  **Home Page (Landing)**
    -   High-impact visual hero section (Machines/Result samples).
    -   Quick Call-to-Action (CTA): "Báo giá ngay" (Get Quote) -> Links to Zalo/Phone.
    -   Featured Services carousel.
    -   Business Hours & Current Status (Open/Closed).

2.  **Service Catalog (Danh sách dịch vụ)**
    -   Detailed pages for key services:
        -   Photocopy (A4-A0).
        -   Color Printing (Laser/Inkjet).
        -   Binding (Keo nhiệt, Lò xo, Bìa cứng).
        -   Scan & Digitization.
        -   Blueprints/Engineering prints.
    -   High-quality imagery for each service.
    -   *Note: No "Add to Cart". Button is "Liên hệ tư vấn".*

3.  **Product Showcase (Sản phẩm in ấn & Văn phòng phẩm)**
    -   Paper types visualizer (Couche, Ford, Art paper).
    -   Sample gallery (Business cards, Flyers, Brochures).
    -   Office supplies inventory (if applicable, e.g., files, pens - purely catalog).

4.  **Contact & Location (Liên hệ)**
    -   Interactive Google Maps integration.
    -   Zalo Chat floating widget (Critical for VN market).
    -   Hotline with click-to-call.
    -   Simple "Request Quote" form (Name, Phone, File Upload option).

5.  **About Us & Trust (Giới thiệu)**
    -   Shop history/experience.
    -   Machine technology highlights (to prove quality/speed).

### 4.2. Non-Functional Requirements
-   **Performance**: Lighthouse score > 90. Fast LCP for mobile users on 4G.
-   **SEO**: Optimized for Vietnamese keywords (e.g., "in ấn giá rẻ", "photocopy gần đây").
-   **Responsive**: 100% Mobile-first design.
-   **Language**: Vietnamese (Primary).

## 5. Technical Architecture
-   **Frontend**: Next.js 14 (App Router).
-   **Styling**: Tailwind CSS v4 (Modern, fast).
-   **Icons/UI**: Lucide React + Custom SVG.
-   **Animation**: Framer Motion (for premium feel).
-   **Deployment**: Vercel (recommended) or private VPS.
-   **CMS (Optional for Phase 2)**: Sanity/Strapi for easier content updates.

## 6. Design Guidelines (Reference)
-   **Style**: Industrial Professional yet Welcoming.
-   **Colors**: 
    -   Primary: Cyan/Teal/Blue (Trust & Ink) OR Red/Yellow (Standard VN Signage colors - TBD).
    -   *Constraint*: No Purple (unless requested).
-   **Typography**: Clean Sans-serif (Inter, Roboto, or Be Vietnam Pro).
-   **Visuals**: Real photos of machines/paper preferred over stock vectors.

## 7. Roadmap

### Phase 1: Digital Presence (MVP)
-   Basic pages (Home, About, Services).
-   Zalo/Map integration.
-   Deploy to production.

### Phase 2: Enhanced Catalog
-   Search functionality.
-   Detailed price estimation table (Calculator).
-   Blog section for printing tips.

### Phase 3: Customer Portal (Future)
-   File upload & Pre-order system.
-   Order status tracking.

---
**Prepared by:** Bale (Antigravity Agent)
