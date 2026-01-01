# AgriPool - Agricultural Transport Pooling Platform

## Project Overview

AgriPool is a full-stack web application designed to solve transportation inefficiencies for farmers. It enables farmers to collectively pool transport resources, reducing costs and improving market access.

---

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Security**: bcrypt

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios with interceptors
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS
- **Icons**: Tabler Icons

---

## Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── authController.js     # Auth logic
│   ├── userController.js     # User management
│   ├── transportController.js # Transport requests
│   └── vehicleController.js  # Vehicle management
├── models/
│   ├── User.js               # User schema
│   ├── TransportRequest.js   # Transport schema
│   └── Vehicle.js            # Vehicle schema
├── routes/
│   ├── authRoutes.js         # Auth endpoints
│   ├── userRoutes.js         # User endpoints
│   ├── transportRoutes.js    # Transport endpoints
│   └── vehicleRoutes.js      # Vehicle endpoints
├── middleware/
│   ├── auth.js               # JWT verification & authorization
│   └── errorHandler.js       # Error handling
├── utils/
│   ├── jwt.js                # Token utilities
│   └── validation.js         # Input validation
├── server.js                 # Main server file
├── package.json
└── .env.example

frontend/
├── src/
│   ├── assets/               # Images, fonts
│   ├── components/
│   │   ├── Alert.jsx         # Alert component
│   │   ├── Loading.jsx       # Loading spinner
│   │   ├── TransportCard.jsx # Transport display
│   │   └── VehicleCard.jsx   # Vehicle display
│   ├── layouts/
│   │   ├── PublicLayout.jsx  # Public pages layout
│   │   ├── FarmerLayout.jsx  # Farmer dashboard layout
│   │   ├── DriverLayout.jsx  # Driver dashboard layout
│   │   └── AdminLayout.jsx   # Admin dashboard layout
│   ├── pages/
│   │   ├── Login.jsx         # Login page
│   │   ├── Register.jsx      # Registration page
│   │   ├── FarmerDashboard.jsx
│   │   ├── CreateTransportRequest.jsx
│   │   ├── JoinPoolPage.jsx
│   │   ├── DriverDashboard.jsx
│   │   ├── CreateVehicle.jsx
│   │   └── ProfilePage.jsx
│   ├── services/
│   │   ├── api.js            # Axios instance with interceptors
│   │   └── store.js          # Redux store
│   ├── slices/
│   │   ├── authSlice.js      # Auth state
│   │   ├── transportSlice.js # Transport state
│   │   └── vehicleSlice.js   # Vehicle state
│   ├── utils/
│   │   └── helpers.js        # Utility functions
│   ├── App.jsx               # Main app with routing
│   ├── main.jsx              # React entry point
│   └── index.css             # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── .env.example
```

---

## Key Features

### 1. Authentication & Authorization
- **JWT-based authentication** with token refresh capability
- **Role-based access control** (RBAC)
  - Farmer: Create and join pooled transport requests
  - Driver: Manage vehicles and accept transport requests
  - Admin: Monitor platform activity and resolve disputes
- Password hashing with bcrypt

### 2. Farmer Features
- **Dashboard**: View all active requests and pooled trips
- **Create Transport Request**: Post produce shipment details
- **Join Pool**: Browse and join existing transport requests
- **Transport History**: Track completed shipments
- **Profile Management**: Update contact details

### 3. Driver Features
- **Dashboard**: Overview of available trips and vehicles
- **Vehicle Management**: Register and manage fleet
- **Trip Acceptance**: Accept pooled transport requests
- **Trip Status Updates**: Update shipment progress
- **Vehicle Verification**: Get vehicles verified by admin

### 4. Pooling Logic

The pooling mechanism works as follows:

1. **Farmer A** creates a transport request for 1000kg of vegetables
2. **Farmer B** finds this request and joins with 500kg
3. The transport request status changes to "Pooled" with total quantity = 1500kg
4. **Driver** can accept the pooled request if vehicle capacity ≥ 1500kg
5. Vehicle load is updated: `currentLoad = totalPooledQuantity`
6. Trip progresses through: Assigned → InTransit → Completed

### 5. Data Flow

```
Frontend (React)
    ↓ (Redux Actions)
    ↓ (API Calls via Axios)
Backend (Node.js)
    ↓ (Controllers)
    ↓ (Models)
Database (MongoDB)
    ↓ (Response)
Frontend (Redux Slices)
    ↓ (State Update)
UI (Components)
```

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/me` - Get user profile
- `PUT /api/users/me` - Update user profile
- `GET /api/users` - Get all users (Admin)
- `PUT /api/users/:id/deactivate` - Deactivate user (Admin)

### Transport Requests
- `POST /api/transport` - Create request (Farmer)
- `GET /api/transport` - Get all requests
- `GET /api/transport/my` - Get user's requests
- `PUT /api/transport/:id/join` - Join pooled request
- `PUT /api/transport/:id/status` - Update status
- `PUT /api/transport/:id/assign-driver` - Assign driver

### Vehicles
- `POST /api/vehicles` - Register vehicle (Driver)
- `GET /api/vehicles` - Get available vehicles
- `GET /api/vehicles/my` - Get user's vehicles
- `PUT /api/vehicles/:id/status` - Update vehicle status
- `PUT /api/vehicles/:id/load` - Update vehicle load
- `PUT /api/vehicles/:id/verify` - Verify vehicle (Admin)

---

## Setup Instructions

### Backend Setup

1. **Install dependencies**:
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   ```

3. **Start MongoDB**:
   ```bash
   # Ensure MongoDB is running on localhost:27017
   mongod
   ```

4. **Run server**:
   ```bash
   npm run dev  # Development with nodemon
   npm start    # Production
   ```

### Frontend Setup

1. **Install dependencies**:
   ```bash
   cd frontend
   npm install
   ```

2. **Configure environment**:
   ```bash
   cp .env.example .env
   # API base URL is configured in vite.config.js
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   npm run preview
   ```

---

## Authentication Flow

1. **User Registration**:
   - User submits form with role selection
   - Backend validates and hashes password with bcrypt
   - JWT token generated and returned
   - Token stored in Redux + localStorage
   - User redirected to appropriate dashboard

2. **Login**:
   - Credentials validated against hashed password
   - JWT token returned
   - Token added to Axios Authorization header
   - Protected routes check token validity

3. **Token Handling**:
   - Request interceptor: Adds "Bearer {token}" to headers
   - Response interceptor: Redirects to login if token expired (401)
   - Token decoded (client-side) to access user role without extra API call

---

## Role-Based Access Control

### Farmer (Role: 'Farmer')
- ✅ View dashboard
- ✅ Create transport requests
- ✅ Join pooled requests
- ✅ View transport history
- ✅ Update profile
- ❌ Register vehicles
- ❌ View admin panel

### Driver (Role: 'Driver')
- ✅ View dashboard
- ✅ Register vehicles
- ✅ View available requests
- ✅ Accept transport requests
- ✅ Update trip status
- ❌ Create transport requests
- ❌ View admin panel

### Admin (Role: 'Admin')
- ✅ View all users
- ✅ Monitor transport activity
- ✅ Verify vehicles
- ✅ Deactivate users
- ✅ View reports

---

## Pooling Logic Implementation

**File**: [backend/controllers/transportController.js](backend/controllers/transportController.js)

**Key Functions**:

1. **createTransportRequest()**: Farmer creates initial request
2. **joinTransportRequest()**: Another farmer joins with their quantity
   - Validates capacity
   - Creates new request marked as "Pooled"
   - Links requests together via `pooledWith` array
   - Updates total quantity
3. **assignDriver()**: Driver accepts pooled request
   - Validates vehicle capacity
   - Updates vehicle load
   - Changes status to "Assigned"

---

## State Management (Redux)

### authSlice
```javascript
{
  user: { id, name, email, role },
  token: "jwt_token",
  isAuthenticated: true,
  loading: false,
  error: null
}
```

### transportSlice
```javascript
{
  requests: [],
  myRequests: [],
  currentRequest: null,
  loading: false,
  error: null
}
```

### vehicleSlice
```javascript
{
  vehicles: [],
  myVehicles: [],
  loading: false,
  error: null
}
```

---

## Error Handling

### Backend
- Custom error middleware catches all errors
- Mongoose validation errors formatted
- 401: Unauthorized (invalid JWT)
- 403: Forbidden (insufficient permissions)
- 404: Not Found (resource doesn't exist)
- 400: Bad Request (validation failed)

### Frontend
- Alert component displays errors
- Axios interceptor redirects on 401
- Form validation before submission
- User-friendly error messages

---

## Security Features

1. **Password Security**:
   - Minimum 6 characters
   - Hashed with bcrypt (salt rounds: 10)
   - Never returned in API responses

2. **JWT Security**:
   - Expires in 7 days by default
   - Secret stored in environment variables
   - Verified on every protected route

3. **Authorization**:
   - Role-based middleware (`authorize()`)
   - Resource ownership validation
   - Admin-only endpoints protected

4. **Input Validation**:
   - Email format validation
   - Phone number format (10 digits)
   - Quantity and capacity validation
   - Description length limits

---

## Performance Optimizations

1. **Database Indexing**:
   - Email uniqueness index
   - Status queries optimized

2. **Data Loading**:
   - Pagination ready (can be added to routes)
   - Lean queries for list endpoints

3. **Frontend**:
   - Redux prevents unnecessary re-renders
   - Code splitting with React Router

---

## Future Enhancements

- [ ] Real-time notifications (Socket.io)
- [ ] Payment integration
- [ ] GPS tracking for trips
- [ ] Rating and review system
- [ ] Push notifications
- [ ] Mobile app (React Native)
- [ ] Advanced analytics for admin
- [ ] Multi-language support

---

## Testing

Run tests with:
```bash
# Backend
npm test

# Frontend
npm run test
```

---

## Deployment

### Backend (Heroku/AWS/DigitalOcean)
```bash
npm run build
npm start
```

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy 'dist' folder
```

---

## Support & Contact

For issues or questions, please create an issue in the repository.

---

## License

This project is licensed under the MIT License.
