---
title: "Vitrine headless React PrestaShop"
slug: "react-prestashop-headless"
summary: "Une vitrine e-commerce headless moderne basée sur React et un tableau de bord d'administration intégrés à l'API Web Service de PrestaShop. Le projet propose une double interface pour les clients et les administrateurs, des imports CSV/XML et des visualisations de données interactives."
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

## Aperçu

Ce projet est une application monopage (SPA) découplée conçue pour servir de frontend moderne à un backend e-commerce PrestaShop. Il exploite l'API Web Service de PrestaShop pour offrir une expérience d'achat headless fluide, tout en proposant un tableau de bord d'administration sécurisé pour gérer la boutique.

### Fonctionnalités clés

- **Deux interfaces distinctes** — Routage et layouts séparés pour la vitrine publique et le portail d'administration sécurisé.
- **Intégration headless PrestaShop** — Connexion complète à l'API Web Service XML REST de PrestaShop via Axios, avec un proxy Vite personnalisé pour contourner les contraintes CORS.
- **Imports massifs avancés** — Parsing CSV côté client (Papaparse) et traitement XML (Fast-XML-Parser) directement dans l'interface d'administration.
- **Visualisation des données** — Graphiques et tableaux interactifs (Recharts) pour suivre en temps réel les stocks, les paniers et les comportements clients.
- **Performances SPA modernes** — Construit avec React 19, Vite et TypeScript, combinant un HMR très rapide en développement et un typage strict dans toute l'application.

### Stack technique

- React 19 (Hooks, Context)
- TypeScript pour un typage fort et une meilleure autocomplétion
- Vite (outil de build et serveur de développement avec proxy)
- React Router DOM v7 (routage côté client)
- Axios et Fast-XML-Parser (API et normalisation XML)
- Recharts (composants de visualisation de données)
- Papaparse (analyse CSV dans le navigateur)