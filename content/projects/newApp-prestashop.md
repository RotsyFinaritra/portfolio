---
title: "React PrestaShop Headless Storefront"
slug: "react-prestashop-headless"
summary: "A modern React-based headless storefront and administration dashboard integrated with PrestaShop's Web Service API. Features a dual-interface for customers and admins, CSV/XML data imports, and interactive data visualization."
tags: ["React", "TypeScript", "Vite", "PrestaShop API", "Headless Commerce"]
github: "https://github.com/RotsyFinaritra/portfolio"
# live: "http://localhost:5173"
thumbnail: "/images/projects/prestashop/prestashop-thumbnail.png"
gallery: ["/images/projects/prestashop/react-1.png",
    "/images/projects/prestashop/react-2.png", 
    "/images/projects/prestashop/react-3.png",
    "/images/projects/prestashop/react-4.png"]
featured: true
order: 2
---

## Overview

This project is a decoupled Single Page Application (SPA) built to serve as a modern frontend for a PrestaShop e-commerce backend. It leverages the PrestaShop Web Service API to provide a seamless, headless shopping experience alongside a dedicated secure administration dashboard to manage the store.

### Key Features

- **Dual Interfaces** — Separate routing and layouts for the public customer storefront and the secured administration portal.
- **Headless PrestaShop Integration** — Fully integrated with PrestaShop's REST XML Web Service API via Axios with a custom Vite proxy for CORS bypass.
- **Advanced Bulk Imports** — Client-side CSV parsing (Papaparse) and XML processing (Fast-XML-Parser) capabilities directly within the admin interface.
- **Data Visualization** — Interactive admin charts and graphs (Recharts) for real-time monitoring of stock levels, carts, and customer behaviors.
- **Modern SPA Performance** — Built with React 19, Vite, and TypeScript combining blazing fast Hot Module Replacement (HMR) during dev and strict type safety across the app.

### Tech Stack

- React 19 (Hooks, Context)
- TypeScript for strong typing and autocompletion
- Vite (Build tool & development server with proxy)
- React Router DOM v7 (Client-side routing)
- Axios & Fast-XML-Parser (API & XML normalization)
- Recharts (Data visualization components)
- Papaparse (In-browser CSV parsing tool)
