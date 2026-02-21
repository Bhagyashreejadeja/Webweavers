# 🌐 WebWeavers Fleet Flow
### *A Rule-Driven, State-Aware Fleet Lifecycle Management System*

> **Elevator Pitch:** WebWeavers Fleet Flow is a high-performance logistics orchestration platform that transforms chaotic fleet operations into a rule-driven, state-aware autonomous lifecycle—ensuring zero compliance gaps and maximum asset utilization.

---

## 📋 Overview
WebWeavers Fleet Flow is an enterprise-grade fleet management solution designed to handle the complexities of modern logistics. Unlike traditional trackers, Fleet Flow is **state-aware**, meaning it understands the real-world operational status of every asset and automatically enforces business rules to prevent human error.

## ⚠️ Problem Statement
Logistics companies often struggle with:
- **Compliance Gaps**: Drivers with expired licenses still on the road.
- **Safety Risks**: Dispatching vehicles that are technically "due for maintenance" or already in the shop.
- **Data Silos**: Poor communication between drivers, dispatchers, and managers.
- **Operational Inefficiency**: Manual weight validation and asset tracking leading to overloads and delays.

## 🚀 Solution Approach
Fleet Flow introduces an **Intelligent State-Driven Architecture**:
- **Operational Guardrails**: Automated "Safety Locks" and "Auto-Hide" rules that remove non-compliant assets from the logic scope.
- **Unified Logic Scopes**: Specific portals (HUDs) tailored to each user role, ensuring they only see information critical to their mission.
- **Real-time Asset Syncing**: Every action (repair log, trip launch) triggers a ripple effect across the system state.

## ✨ Key Features
- **Intelligent Dispatcher**: Real-time cargo weight validation against vehicle capacity.
- **Digital Garage**: A centralized registry for fleet assets with granular status tracking.
- **Driver Safety Profiles**: Automated compliance monitoring and safety scoring.
- **Tactical HUD**: A high-contrast, cyberpunk-inspired interface for drivers in the field.
- **Financial Intelligence**: ROI-focused reports identifying "dead stock" and fuel efficiency trends.

## 🔐 Role-Based Access Control (RBAC)
Fleet Flow implements a strict multi-user portal system integrated with Supabase Auth:

| Role | logic Scope | Key Permissions | Access Point |
| :--- | :--- | :--- | :--- |
| **Manager** | Strategic Oversight | ROI Reports, Financials, Fleet Scaling | `/admin/dashboard` |
| **Dispatcher** | Tactical Operations | Trip Assignments, Driver Registry, Maintenance | `/trips` |
| **Driver** | Mission Execution | Real-time Telemetry, Command Link, Cargo Data | `/tactical-hud` |

## 📦 System Modules
- **Secure Gateway**: A Zod-validated, Odoo-inspired premium login gateway.
- **Registry Node**: Management of vehicles and drivers with state persistence.
- **Operational Control**: The "Brain" for dispatching trips with weight validation.
- **Maintenance Hub**: Rule-based logging that triggers "In Shop" states automatically.
- **Analytic Core**: Financial transparency and fuel efficiency trend visualization.

## 🛠️ Tech Stack
- **Frontend**: React 19, Vite 8, Framer Motion (Animations).
- **Styling**: Tailwind CSS v4 (Custom Monotone Brown Theme).
- **Icons**: Lucide React.
- **Backend / Auth**: Supabase (PostgreSQL, Auth, RBAC).
- **Validation**: Zod + React Hook Form.

## ⚙️ Installation & Setup
Follow these steps to deploy the system locally:

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd Webweavers/Webweavers
   ```

2. **Install Dependencies**
   ```bash
   pnpm install
   ```

3. **Configure Environment**
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run Development Server**
   ```bash
   pnpm dev
   ```

## 🏗️ Project Architecture
The system follows a **Modular Service-Driven Pattern**:
- `/src/pages`: Isolated modules for each logical scope (reports, dispatch, HUD).
- `/src/services`: Centralized state management and mock/live API bridges.
- `/src/components`: Atomic UI components following the "WebWeavers" design language.

## 🎨 Design System: Monotone Brown
Fleet Flow utilizes a custom-curated **Monotone Brown Aesthetic**:
- **Primary**: `#4B2C20` (Brown-900) - Premium, earthy, and stable.
- **Secondary**: `#FDF8F6` (Cream) - High legibility and soft contrast.
- **Principles**: 100% responsive spacing system, smooth micro-animations, and glassmorphism accents.

## 🔮 Future Improvements
- **AI Route Optimization**: Predictive pathing based on current vehicle load.
- **IoT Integration**: Live fuel sensor data via hardware bridge.
- **Predictive Maintenance**: ML-driven alerts for potential engine failures before they happen.

## 👥 Team Information
**WebWeavers Team**
- *Pioneering the next generation of rule-driven logistics.*

---
*Built for the Odoo Vidhyapith 2026 Hackathon.*

