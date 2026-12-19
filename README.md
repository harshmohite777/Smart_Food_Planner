<p align="center">
  <img src="./client/public/mealmitra-logo.png" alt="MealMitra — Every Meal Deserves a Purpose." width="340" />
</p>

<h1 align="center">MealMitra — Smart Food Planner &amp; Donation Platform</h1>

<p align="center">
  <em>"Every Meal Deserves a Purpose."</em><br />
  A full-stack MERN platform bridging surplus food from restaurants, caterers, and households with verified NGOs, community shelters, and volunteer rescue networks in real time.
</p>

---

## Project Name and Description

**MealMitra (Smart Food Planner)** is a full-stack web application built with the **MERN stack (MongoDB, Express.js, React.js, Node.js)** to reduce edible food waste and combat community hunger.

Restaurants, banquet halls, caterers, and individual donors can list surplus meals with quantity, dietary tags, food safety details, and expiry windows. Verified NGOs and charitable shelters can discover nearby donations, submit food requests, and coordinate pickup and delivery alongside volunteer couriers—while platform administrators oversee users, categories, audit logs, and impact analytics.

### 🎬 Product Overview Video

<video src="./brag-output/brag.mp4" controls width="100%"></video>

[![Watch MealMitra Product Overview Video](./brag-output/thumbnail.png)](./brag-output/brag.mp4)

> [Watch Product Overview Video (`brag-output/brag.mp4`)](./brag-output/brag.mp4)

---

## Features and Functionality

### Role-Based Experience

* **🍱 Food Donor (`donor`)**
  * Multi-step donation creation wizard supporting single or **multi-item listings** (e.g., rice + grains + cooked meals) across flexible units (`kg`, `grams`, `litres`, `packets`, `bags`, `pieces`, `meals`, `boxes`, `servings`).
  * Food safety metadata capture (`storageType`, `temperatureMaintained`, `allergens`, `safetyCertifications`), image upload, recurring schedules (`daily`, `weekly`, `biweekly`, `monthly`), and **anonymous donation** mode.
  * Choice of handover method (`ngo_pickup`, `self_delivery`, `arrange_pickup`, `choose_ngo`, `need_help`).
  * Incoming NGO request review (approve or decline with reason), printable **Donation Certificates** on delivery, and personal impact metrics (units delivered, estimated meals served, estimated CO₂ saved).

* **🤝 NGO / Receiver (`receiver`)**
  * Search and multi-filter food catalog by keyword, category, dietary type (`Veg`, `Non-Veg`, `Vegan`, etc.), donation method, and city/location.
  * Highlighting of urgent, expiring-soon food listings on the NGO dashboard.
  * Request submission with requested quantity and distribution plan, plus end-to-end pickup status tracking.

* **🚚 Volunteer / Pickup Partner (`volunteer`)**
  * Browse unassigned accepted pickups ready for collection and claim delivery tasks.
  * Update pickup partner details (driver name, phone, vehicle number, notes) and advance delivery status (`Accepted` ➔ `Picked Up` ➔ `Delivered`).

* **👑 Administrator (`admin`)**
  * User directory with search, role filtering, account status control (`active` / `blocked`), and deletion safeguards.
  * Donation listing moderation and full food category management (create, edit, delete with active-listing checks).
  * Visual **Analytics & Impact Reports** (`BarChart` & `DonutChart`) covering category volume, city distribution, dietary breakdown, monthly counts, and Top Donors Leaderboard.
  * System-wide **Activity Audit Logs** and configurable platform settings.

### Core Platform Capabilities

* **Smart NGO Matching (`GET /api/donations/:id/match`)**: Scores active NGOs using city/state proximity, accepted food types, organization profile, and pincode matching.
* **Live Pickup Lifecycle**: Step-by-step status timeline tracking across `Pending` ➔ `Accepted` ➔ `Picked Up` ➔ `Delivered`.
* **Notification Center**: Unread count badge, dropdown popover, mark-as-read/delete controls, and background polling.
* **Theme & Accessibility System**: Switch seamlessly between **Light**, **Dark**, and **High Contrast** modes directly from the navigation bar.

---

## Technologies Used

| Layer | Technologies & Libraries |
|---|---|
| **Frontend** | React 18 (`react`, `react-dom`), React Router DOM v6, Vite 5, Axios, Lucide React, Canvas Confetti, Custom CSS3 Design System |
| **Backend** | Node.js (`>= 18`), Express.js v4, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, Multer, `express-validator`, Morgan, `dotenv` |
| **Database** | MongoDB / MongoDB Atlas, Mongoose ODM v8 (8 schemas), `mongodb-memory-server` automatic local fallback |
| **Dev & Tooling** | `concurrently`, Nodemon, Vite proxy for `/api` and `/uploads` |

---

## Application Architecture

<p align="center">
  <img src="./assets/architecture-diagram.jpg" alt="MealMitra Application Architecture Diagram" width="100%" />
</p>

1. **Web Application (`client/src/`)**:
   * [`App.jsx`](client/src/App.jsx) coordinates routing across public pages, role-protected dashboards, and shared layouts (`Navbar.jsx`, `DashboardLayout.jsx`, `Sidebar.jsx`).
   * [`AuthContext.jsx`](client/src/context/AuthContext.jsx), [`NotificationContext.jsx`](client/src/context/NotificationContext.jsx), and [`ToastContext.jsx`](client/src/context/ToastContext.jsx) manage session state, periodic notification updates, and UI feedback.
   * Service modules (`authService.js`, `donationService.js`, `requestService.js`, `adminService.js`, etc.) communicate through the shared Axios client in [`api.js`](client/src/services/api.js).
2. **REST API Gateway (`server/app.js` & `server/routes/`)**:
   * Express mounts modular route handlers under `/api/auth`, `/api/users`, `/api/donations`, `/api/requests`, `/api/categories`, `/api/notifications`, and `/api/admin`, guarded by JWT (`auth.js`), RBAC (`role.js`), validation (`validator.js`), and upload (`upload.js`) middleware.
3. **Domain Controllers & Mongoose Models (`server/controllers/` & `server/models/`)**:
   * Controllers implement business logic, smart matching, status transitions, and reporting aggregations across `User`, `Role`, `FoodDonation`, `FoodRequest`, `Category`, `Notification`, `ActivityLog`, and `Setting` models.
4. **Platform Services & Persistence (`server/config/` & `server/services/`)**:
   * [`db.js`](server/config/db.js) connects to MongoDB (or automatically starts an in-memory MongoDB instance when no external DB is reachable), while `logService.js` and `notificationService.js` persist audit logs and user alerts.

---

## Setup and Installation Instructions

### Prerequisites

* **Node.js** `v18.0.0` or higher
* **npm** `v9.0.0` or higher
* **MongoDB** (Local MongoDB or MongoDB Atlas URI — optional for local evaluation, as `server/config/db.js` automatically falls back to `mongodb-memory-server` if the configured `MONGO_URI` cannot be reached)

### 1. Clone the Repository

```bash
git clone https://github.com/harshmohite777/Smart_Food_Planner.git
cd Smart_Food_Planner
```

### 2. Install Dependencies

Install root, server, and client dependencies with a single command:

```bash
npm install
npm run install:all
```

### 3. Configure Environment Variables

Copy the server environment template and fill in your values:

```bash
# Windows PowerShell
Copy-Item server/.env.example server/.env

# macOS / Linux
cp server/.env.example server/.env
```

Edit `server/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/smart-food-donation
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

*(Optional)* For separate frontend/backend deployments, copy `client/.env.example` to `client/.env` and set `VITE_API_BASE_URL`. In local development, Vite automatically proxies `/api` and `/uploads` requests to `http://localhost:5000`.

### 4. Seed Sample Data (Optional)

You can manually populate comprehensive sample data into your configured MongoDB database:

```bash
npm run seed
```

> Note: On server startup, [`startupSeed.js`](server/scripts/startupSeed.js) also automatically seeds demo accounts, food categories, sample donations, and sample requests if the database has no existing data.

---

## Instructions to Run the Application

### Development Mode (Frontend + Backend Concurrently)

From the repository root:

```bash
npm run dev
```

* **Frontend App (Vite):** `http://localhost:5173`
* **Backend API (Express):** `http://localhost:5000`
* **API Health Check:** `http://localhost:5000/api/health`

Or run each service in its own terminal:

```bash
# Terminal 1 — Backend
npm run server

# Terminal 2 — Frontend
npm run client
```

### Production Build & Start

```bash
npm run build
npm start
```

### Demo Accounts

When using the startup seeder (`startupSeed.js`) or full seeder (`npm run seed`), you can sign in with:

| Role | Email | Password | Seeder |
|---|---|---|---|
| **Admin** | `admin@nourish.demo` | `Admin@123` | Startup seeder |
| **Donor** | `donor@nourish.demo` | `Donor@123` | Startup seeder |
| **NGO / Receiver** | `ngo@nourish.demo` | `Ngo@1234` | Startup seeder |
| **Volunteer** | `volunteer@nourish.demo` | `Volunteer@123` | Startup seeder |
| **Admin (Full Seed)** | `admin@fooddonation.org` | `admin123` | `npm run seed` |
| **Donor (Full Seed)** | `donor@tajkitchen.com` | `donor123` | `npm run seed` |
| **NGO (Full Seed)** | `hope.foundation@ngo.org` | `receiver123` | `npm run seed` |
| **Volunteer (Full Seed)** | `volunteer@foodcare.org` | `volunteer123` | `npm run seed` |

---

## Screenshots and a Short Demonstration

### Application Screenshots (PNG)

#### 1. Landing & Home Page
![MealMitra Home Page](./screenshots/homepage.png)

#### 2. Donor Control Center Dashboard
![MealMitra Donor Dashboard](./screenshots/donor-dashboard.png)

#### 3. NGO / Receiver Distribution Hub
![MealMitra NGO Receiver Dashboard](./screenshots/ngo-dashboard.png)

#### 4. Admin Analytics & Impact Reports
![MealMitra Admin Analytics & Impact Reports](./screenshots/impact-dashboard.png)

### Short Demonstration

<video src="./demo-video.mp4" controls width="100%"></video>

[![Watch MealMitra Short Demonstration Video](./brag-output/brag.jpg)](./demo-video.mp4)

* **▶️ Short Demonstration Video:** [Watch Short Demonstration (`demo-video.mp4`)](./demo-video.mp4)
* **🎬 Product Overview Video:** [Watch Product Overview (`brag-output/brag.mp4`)](./brag-output/brag.mp4)

---

## AI Development Experience – Code0

We leveraged Code0 as an AI-powered development assistant during the development of our Smart Food Planner – MealMitra platform. It helped accelerate the development process by assisting with UI generation, component development, code structuring, and frontend implementation.
Code0 was used to improve development efficiency, reduce repetitive coding tasks, and support the implementation of responsive and user-friendly interfaces.

### Specific Tasks Performed Using Code0

1. **UI/UX Design and Component Generation**
   - Generated and refined modern UI components for the MealMitra platform.
   - Improved dashboard layouts, navigation bars, forms, and reusable components.
   - Focused on creating a clean and responsive user interface.

2. **Frontend Development**
   - Assisted in developing React components.
   - Generated reusable JSX structures for different application modules.
   - Improved component organization and frontend code readability.

3. **Dashboard Development**
   - Assisted in designing food donation and food request dashboards.
   - Structured information cards, status indicators, and data presentation components.
   - Improved the overall dashboard experience for users.

4. **Responsive Design and Styling**
   - Assisted with CSS and Tailwind CSS styling.
   - Improved layouts for desktop, tablet, and mobile screens.
   - Refined spacing, typography, colors, and component alignment.

5. **Code Refinement and Debugging**
   - Used AI assistance to identify potential frontend implementation issues.
   - Refined existing React components and styling.
   - Improved code readability, consistency, and maintainability.

---

## Future Improvements

1. **Geolocation & Interactive Map Discovery:** Integrate live map pins and radius-based filtering (e.g., 5 km / 10 km) so NGOs and volunteers can view nearby surplus food and optimize pickup routes.
2. **Real-Time Alerts (WebSockets, SMS & WhatsApp):** Push instant notifications via Socket.IO, SMS, or WhatsApp webhooks when perishable meals are posted nearby.
3. **QR Code & OTP Handover Verification:** Support mobile QR scanning and live OTP verification during physical pickup and delivery confirmation.
4. **AI Surplus & Demand Forecasting:** Predict peak surplus food availability from recurring donors and forecast shelter demand patterns across neighborhoods.
5. **Cloud Media Storage & Horizontal Scaling:** Offload uploaded food images from local disk (`server/uploads`) to object storage (e.g., S3/Cloudinary) with Redis caching and containerized deployment for multi-city scale.
