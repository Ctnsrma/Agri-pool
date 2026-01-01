# Complete Project Folder Structure

## 📁 Full Directory Tree

```
Dashboard/
│
├── backend/
│   │
│   ├── config/
│   │   └── db.js                    (MongoDB connection configuration)
│   │
│   ├── controllers/
│   │   ├── authController.js        (Register, Login, Get Current User)
│   │   ├── userController.js        (Get Profile, Update Profile, Admin User Ops)
│   │   ├── transportController.js   (Create, Read, Join, Assign Driver to Requests)
│   │   └── vehicleController.js     (Register, Manage, Verify Vehicles)
│   │
│   ├── models/
│   │   ├── User.js                  (User schema: Farmer/Driver/Admin)
│   │   ├── TransportRequest.js      (Transport request with pooling support)
│   │   └── Vehicle.js               (Vehicle with capacity tracking)
│   │
│   ├── routes/
│   │   ├── authRoutes.js            (POST /register, /login, GET /me)
│   │   ├── userRoutes.js            (GET /me, PUT /me, Admin routes)
│   │   ├── transportRoutes.js       (CRUD for transport requests + pooling)
│   │   └── vehicleRoutes.js         (CRUD for vehicles + verification)
│   │
│   ├── middleware/
│   │   ├── auth.js                  (protect, authorize middleware)
│   │   └── errorHandler.js          (Global error handler, 404 handler)
│   │
│   ├── utils/
│   │   ├── jwt.js                   (Token generation & verification)
│   │   └── validation.js            (Input validation helpers)
│   │
│   ├── server.js                    (Express app + routes + middleware setup)
│   ├── package.json                 (Dependencies: express, mongoose, bcrypt, jwt)
│   └── .env.example                 (Environment variables template)
│
├── frontend/
│   │
│   ├── src/
│   │   │
│   │   ├── assets/                  (Images, icons, static files)
│   │   │
│   │   ├── components/
│   │   │   ├── Alert.jsx            (Error/success/warning alerts)
│   │   │   ├── Loading.jsx          (Loading spinner)
│   │   │   ├── TransportCard.jsx    (Transport request card display)
│   │   │   └── VehicleCard.jsx      (Vehicle card with capacity gauge)
│   │   │
│   │   ├── layouts/
│   │   │   ├── PublicLayout.jsx     (Navigation bar + footer for public pages)
│   │   │   ├── FarmerLayout.jsx     (Sidebar + dashboard for farmers)
│   │   │   ├── DriverLayout.jsx     (Sidebar + dashboard for drivers)
│   │   │   └── AdminLayout.jsx      (Sidebar + dashboard for admins)
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx            (Login form)
│   │   │   ├── Register.jsx         (Registration with role selection)
│   │   │   ├── FarmerDashboard.jsx  (Overview of farmer's requests)
│   │   │   ├── CreateTransportRequest.jsx (Create new transport request)
│   │   │   ├── JoinPoolPage.jsx     (Browse & join pooled requests)
│   │   │   ├── DriverDashboard.jsx  (Overview of driver's vehicles & trips)
│   │   │   ├── CreateVehicle.jsx    (Vehicle registration form)
│   │   │   └── ProfilePage.jsx      (User profile edit - works for all roles)
│   │   │
│   │   ├── services/
│   │   │   ├── api.js               (Axios instance with JWT interceptors)
│   │   │   └── store.js             (Redux store configuration)
│   │   │
│   │   ├── slices/
│   │   │   ├── authSlice.js         (Auth state: user, token, isAuthenticated)
│   │   │   ├── transportSlice.js    (Transport state: requests, myRequests)
│   │   │   └── vehicleSlice.js      (Vehicle state: vehicles, myVehicles)
│   │   │
│   │   ├── utils/
│   │   │   └── helpers.js           (Utilities: validation, formatting, colors)
│   │   │
│   │   ├── App.jsx                  (Main router + protected route component)
│   │   ├── main.jsx                 (React entry point with Redux Provider)
│   │   └── index.css                (Global Tailwind CSS styles)
│   │
│   ├── index.html                   (HTML template)
│   ├── vite.config.js               (Vite config with proxy for API)
│   ├── tailwind.config.js           (Tailwind CSS configuration)
│   ├── postcss.config.js            (PostCSS with Tailwind plugin)
│   ├── package.json                 (Dependencies: react, redux, axios, tailwind)
│   └── .env.example                 (Environment variables template)
│
├── README.md                        (Comprehensive project documentation)
├── ARCHITECTURE.md                  (Detailed architecture & design patterns)
└── QUICKSTART.md                    (Quick setup & testing guide)
```

---

## 📊 File Count Summary

| Folder | Count | Purpose |
|--------|-------|---------|
| Backend Controllers | 4 | Business logic for each module |
| Backend Models | 3 | Database schemas |
| Backend Routes | 4 | API endpoint definitions |
| Backend Middleware | 2 | Authentication & error handling |
| Backend Config/Utils | 3 | Database & helper utilities |
| Frontend Pages | 8 | User-facing interfaces |
| Frontend Components | 4 | Reusable UI components |
| Frontend Layouts | 4 | Role-based page layouts |
| Frontend Slices | 3 | Redux state management |
| Frontend Services/Utils | 2 | API & utilities |
| Config Files | 4 | Vite, Tailwind, PostCSS configs |
| Documentation | 3 | README, Architecture, QuickStart |
| **TOTAL** | **47 Files** | Production-ready codebase |

---

## 🔄 Module Relationships

### Backend
```
                    ┌─────────────────────┐
                    │   Express Server    │
                    │   (server.js)       │
                    └──────────┬──────────┘
                               │
                ┌──────────────┼──────────────┐
                │              │              │
         ┌──────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐
         │   Auth      │ │   User      │ │  Transport  │
         │   Routes    │ │   Routes    │ │   Routes    │
         └──────┬──────┘ └──────┬──────┘ └──────┬──────┘
                │               │               │
         ┌──────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐
         │   Auth      │ │   User      │ │  Transport  │
         │ Controller  │ │ Controller  │ │ Controller  │
         └──────┬──────┘ └──────┬──────┘ └──────┬──────┘
                │               │               │
         ┌──────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐
         │    User     │ │    User     │ │  Transport  │
         │    Model    │ │    Model    │ │   Request   │
         │             │ │             │ │   Model     │
         └─────────────┘ └─────────────┘ └─────────────┘
                │               │               │
                └───────────────┼───────────────┘
                                │
                         ┌──────▼──────┐
                         │   MongoDB   │
                         │ Collections │
                         └─────────────┘
```

### Frontend
```
                    ┌──────────────────┐
                    │   React App      │
                    │   (App.jsx)      │
                    └──────────┬───────┘
                               │
         ┌─────────────────────┼─────────────────────┐
         │                     │                     │
    ┌────▼────┐           ┌────▼────┐           ┌────▼────┐
    │  Farmer  │           │  Driver  │           │  Admin   │
    │ Layout   │           │ Layout   │           │ Layout   │
    └────┬─────┘           └────┬─────┘           └────┬─────┘
         │                      │                      │
    ┌────▼──────────────────────▼──────────────────────▼────┐
    │              Redux Store (Slices)                      │
    │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐  │
    │  │ Auth Slice   │ │ Transport    │ │ Vehicle      │  │
    │  │              │ │ Slice        │ │ Slice        │  │
    │  └──────────────┘ └──────────────┘ └──────────────┘  │
    └────┬──────────────────────┬──────────────────────────┘
         │                      │
    ┌────▼──────┐          ┌────▼──────┐
    │ Pages     │          │ Components│
    │ (8 files) │          │ (4 files) │
    └────┬──────┘          └────┬──────┘
         │                      │
    ┌────▼──────────────────────▼────┐
    │     Axios API Service           │
    │   (with JWT interceptors)       │
    └────┬──────────────────────────┬─┘
         │                          │
         └──────────────┬───────────┘
                        │
                 ┌──────▼──────┐
                 │   Backend   │
                 │   API       │
                 │ (port 5000) │
                 └─────────────┘
```

---

## 🔐 Authentication & Authorization Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     User Action                              │
│  (Click Login Button)                                        │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────▼─────────────┐
        │  Check if token in      │
        │  localStorage + Redux    │
        │  isAuthenticated?        │
        └────────┬────────┬────────┘
                 │        │
           YES  │        │ NO
                 │        │
        ┌────────▼───┐   └──────────────────┐
        │   Render   │                      │
        │  Dashboard │              ┌──────▼─────┐
        │   Layout   │              │  Show      │
        └────────┬───┘              │  Login     │
                 │                  │  Form      │
                 │                  └─────┬──────┘
                 │                        │
                 │              ┌─────────▼─────────┐
                 │              │ Submit Credentials│
                 │              └────────┬──────────┘
                 │                       │
                 │           ┌───────────▼──────────┐
                 │           │ POST /api/auth/login │
                 │           │ (No JWT yet)         │
                 │           └───────────┬──────────┘
                 │                       │
                 │           ┌───────────▼──────────────────┐
                 │           │ Backend: Verify Credentials  │
                 │           │ hash(password) === stored    │
                 │           └───────────┬──────────────────┘
                 │                       │
                 │           ┌───────────▼──────────┐
                 │           │ Generate JWT Token   │
                 │           │ Return {token, user} │
                 │           └───────────┬──────────┘
                 │                       │
                 │           ┌───────────▼────────────────┐
                 │           │ Store token in:            │
                 │           │ - Redux (auth.token)       │
                 │           │ - localStorage ("token")   │
                 │           └───────────┬────────────────┘
                 │                       │
                 │           ┌───────────▼──────────┐
                 │           │ Redirect based on    │
                 │           │ user.role:           │
                 │           │ Farmer → /dashboard  │
                 │           │ Driver → /driver/...│
                 │           │ Admin → /admin/...  │
                 │           └───────────┬──────────┘
                 │                       │
                 └───────────┬───────────┘
                             │
              ┌──────────────▼──────────────┐
              │ Protected Routes Check:     │
              │ ProtectedRoute Component    │
              └──────────────┬──────────────┘
                             │
              ┌──────────────▼────────────┐
              │ Axios Interceptor:        │
              │ Add: Authorization Header │
              │ Bearer {JWT_token}        │
              └──────────────┬────────────┘
                             │
              ┌──────────────▼────────────────┐
              │ Every API Request includes:   │
              │ Headers {                     │
              │   Authorization: Bearer JWT   │
              │ }                             │
              └──────────────┬────────────────┘
                             │
              ┌──────────────▼──────────────┐
              │ Backend Middleware: protect │
              │ Verify JWT token validity   │
              │ Attach user to request      │
              └──────────────┬──────────────┘
                             │
              ┌──────────────▼──────────────┐
              │ Backend Middleware:         │
              │ authorize(role)             │
              │ Check user.role against     │
              │ required role               │
              └──────────────┬──────────────┘
                             │
              ┌──────────────▼──────────────┐
              │ Controller executes         │
              │ Business logic              │
              │ Database query              │
              └──────────────┬──────────────┘
                             │
              ┌──────────────▼──────────────┐
              │ Response sent to Frontend   │
              └──────────────┬──────────────┘
                             │
              ┌──────────────▼──────────────┐
              │ Redux Slice Updates State   │
              │ Components Re-render        │
              │ UI displays data            │
              └──────────────────────────────┘
```

---

## 📝 File Purpose Reference

### Controllers (Business Logic)
| File | Key Functions |
|------|---------------|
| authController.js | register(), login(), getMe() |
| userController.js | getUserProfile(), updateUserProfile(), getAllUsers() |
| transportController.js | createTransportRequest(), joinTransportRequest(), assignDriver() |
| vehicleController.js | createVehicle(), getMyVehicles(), updateVehicleStatus() |

### Models (Database Schemas)
| File | Collections | Key Fields |
|------|-------------|-----------|
| User.js | users | name, email, password, role, phone, location |
| TransportRequest.js | transportrequests | farmer, quantity, status, pooledWith, assignedDriver |
| Vehicle.js | vehicles | driver, capacity, currentLoad, status, verificationStatus |

### Routes (API Endpoints)
| File | Base Route | Key Endpoints |
|------|-----------|--------------|
| authRoutes.js | /api/auth | /register, /login, /me |
| userRoutes.js | /api/users | /me, /:id, /deactivate |
| transportRoutes.js | /api/transport | /, /my, /join, /assign-driver |
| vehicleRoutes.js | /api/vehicles | /, /my, /verify |

### Pages (User Interfaces)
| File | Purpose | Route |
|------|---------|-------|
| Login.jsx | User authentication | /login |
| Register.jsx | New user signup | /register |
| FarmerDashboard.jsx | Farmer overview | /dashboard |
| CreateTransportRequest.jsx | Create request | /transport/create |
| JoinPoolPage.jsx | Join pooled request | /transport/available |
| DriverDashboard.jsx | Driver overview | /driver/dashboard |
| CreateVehicle.jsx | Register vehicle | /driver/vehicles/create |
| ProfilePage.jsx | Edit profile | /profile |

---

## 🎯 Data Flow Paths

### Path 1: Farmer Creates Transport Request
```
1. FarmerDashboard.jsx
   ↓ User clicks "Create Request"
2. CreateTransportRequest.jsx
   ↓ Form submitted
3. transportAPI.create(formData)
   ↓ Axios POST /api/transport
4. transportController.createTransportRequest()
   ↓ Business logic validation
5. TransportRequest.create()
   ↓ Mongoose
6. MongoDB: Document inserted
   ↓ Response with created request
7. Frontend: Redux createRequestSuccess()
   ↓ Update state
8. Component re-renders
   ↓ Navigate to dashboard
```

### Path 2: Farmer Joins Pooled Request
```
1. JoinPoolPage.jsx
   ↓ Shows available requests
2. User clicks "Join Pool"
   ↓ transportAPI.join(requestId, {quantity})
3. axios interceptor adds JWT
4. transportController.joinTransportRequest()
   ↓ Create new request + link to original
5. MongoDB: Updated documents
   ↓ Response
6. Redux: joinRequestSuccess()
   ↓ Update state
7. UI reflects pooled status
```

### Path 3: Driver Accepts Request
```
1. DriverDashboard.jsx
   ↓ Shows available requests
2. User selects vehicle + request
   ↓ transportAPI.assignDriver(requestId, {vehicleId})
3. transportController.assignDriver()
   ↓ Validate capacity
   ↓ Update vehicle load
   ↓ Update request status
4. MongoDB: Documents updated
   ↓ Response
5. Redux: State updated
   ↓ Vehicle now shows load
   ↓ Request shows assigned driver
```

---

## 🔑 Key Integration Points

1. **Middleware Chain**: `protect` → `authorize` → `controller`
2. **State Flow**: `Page` → `Redux Action` → `API Call` → `Response` → `Reducer` → `Re-render`
3. **Token Flow**: `Register/Login` → `Generate JWT` → `Store locally` → `Add to headers` → `Verify in middleware`
4. **Pooling Logic**: `Create Request` → `Join Request` → `Link requests` → `Sum quantities` → `Assign driver` → `Update vehicle load`

---

## 📞 Navigation Map

### Public Pages
- `/login` → Login page
- `/register` → Register page
- `/` → Home page

### Farmer Routes
- `/dashboard` → Dashboard overview
- `/transport/create` → Create request form
- `/transport/available` → Browse & join requests
- `/profile` → Edit profile

### Driver Routes
- `/driver/dashboard` → Dashboard overview
- `/driver/vehicles` → List vehicles
- `/driver/vehicles/create` → Register new vehicle
- `/profile` → Edit profile

### Admin Routes
- `/admin/dashboard` → Admin overview
- `/admin/users` → Manage users
- `/admin/transport` → Monitor transports
- `/admin/vehicles` → Manage vehicles
- `/profile` → Edit profile

---

This document provides a complete reference for understanding the project structure, file purposes, and data flows. Refer back to this whenever navigating the codebase!
