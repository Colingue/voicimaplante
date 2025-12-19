# Voicimaplante — Architecture

This document summarizes the high-level architecture, core data flows

## Tech stack

- Frontend: Next.js 16 (App Router) + React 19, TypeScript
- UI: shadcn/ui (Radix primitives), Tailwind CSS v4, lucide-react icons
- Backend / DB: Supabase (Postgres + Realtime + Storage + Auth)
- Server primitives: Next.js server actions and SSR, Supabase SSR helpers
- Validation: Zod schemas
- Notifications: Sonner
