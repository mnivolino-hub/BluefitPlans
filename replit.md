# BlueFit - Academia de Musculação e Lutas

## Overview
BlueFit is a modern, minimalist web application for a Brazilian gym offering musculação (bodybuilding) and lutas (martial arts) plans with easy PIX payment integration. The application features a stunning hero section, elegant plan cards, and a seamless payment flow without requiring user authentication.

**Current State**: MVP in development - Schema and Frontend complete, Backend in progress

## Recent Changes
- **2024-10-29**: Initial project setup with database schema (planos, pagamentos)
- **2024-10-29**: Complete frontend implementation with hero section, plan catalog, PIX payment modal
- **2024-10-29**: Design system configured with blue gradient palette (#007BFF, #00AEEF)
- **2024-10-29**: Generated hero image for energetic gym training scene

## Tech Stack
- **Frontend**: React, Wouter (routing), TanStack Query, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL with Drizzle ORM
- **Additional Libraries**: react-qr-code for QR Code generation

## Project Architecture

### Database Schema
1. **planos** - Gym membership plans
   - id (varchar, UUID)
   - nome (text) - Plan name
   - tipo (text) - "musculação" or "lutas"
   - descricao (text) - Plan description
   - preco (decimal) - Monthly price
   - duracaoMeses (integer) - Duration in months

2. **pagamentos** - Payment records
   - id (varchar, UUID)
   - planoId (varchar) - References planos.id
   - valor (decimal) - Payment amount
   - metodo (text) - Payment method (default: "PIX")
   - status (text) - "pendente" or "confirmado"
   - pixCode (text) - Generated PIX code
   - criadoEm (timestamp) - Creation timestamp

### API Endpoints
- `GET /api/planos` - List all available plans
- `POST /api/pix` - Generate PIX payment code and register payment
  - Body: `{ planoId: string }`
  - Returns: `{ code: string, pagamento: Pagamento }`

### Frontend Components
- **Home Page** (`client/src/pages/home.tsx`)
  - Hero section with motivational imagery and CTA
  - Benefits section highlighting key features
  - Plans section with elegant cards for each plan type
  - PIX payment modal with QR Code display
  - Success confirmation state
  - Footer with contact information

### Design System
- **Color Palette**: Blue gradient (#007BFF → #00AEEF), White, Gray
- **Typography**: Poppins (primary), Inter (fallback)
- **Components**: Shadcn UI with custom blue gradient styling
- **Animations**: Subtle hover lifts on cards, smooth transitions

## User Flow
1. User lands on hero section showcasing BlueFit brand
2. Scrolls to view benefits (no fidelity, easy payment, full access)
3. Browses available plans (musculação and lutas)
4. Clicks "Gerar PIX" on desired plan
5. Modal displays QR Code and copyable PIX code
6. User completes payment and clicks "Confirmar Pagamento"
7. Success message displayed with confirmation

## Development Notes
- No user authentication required (per requirements)
- PIX integration is mock/simulated for demonstration
- Focus on minimalist, conversion-focused design
- Responsive design for mobile and desktop
- All interactive elements have data-testid attributes for testing

## Next Steps
- Complete backend API implementation
- Seed initial plan data
- Test complete payment flow end-to-end
- Deploy to production
