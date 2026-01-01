# AgriPool - Production-Grade Full-Stack Architecture Guide

## 📋 PROJECT SUMMARY

**AgriPool** is a full-stack transportation pooling platform enabling farmers to collectively reduce shipping costs for agricultural produce. The application uses a modern tech stack with production-ready architecture patterns.

---

## 🏗️ COMPLETE PROJECT STRUCTURE

```
Dashboard/
├── backend/
│   ├── config/
│   │   └── db.js                      # MongoDB connection setup
│   ├── controllers/
│   │   ├── authController.js          # Register, Login, Get current user
│   │   ├── userController.js          # Profile CRUD, Admin user management
│   │   ├── transportController.js     # Request CRUD, Pooling logic
│   │   └── vehicleController.js       # Vehicle CRUD, Fleet management
│   ├── models/
│   │   ├── User.js                    # User schema (Farmer/Driver/Admin)
│   │   ├── TransportRequest.js        # Transport request schema
│   │   └── Vehicle.js                 # Vehicle schema with capacity tracking
│   ├── routes/
│   │   ├── authRoutes.js              # /api/auth endpoints
│   │   ├── userRoutes.js              # /api/users endpoints
│   │   ├── transportRoutes.js         # /api/transport endpoints
│   │   └── vehicleRoutes.js           # /api/vehicles endpoints
│   ├── middleware/
│   │   ├── auth.js                    # JWT verification & role-based authorization
│   │   └── errorHandler.js            # Global error handling
│   ├── utils/
│   │   ├── jwt.js                     # Token generation & verification
│   │   └── validation.js              # Input validation helpers
│   ├── server.js                      # Express app setup & route mounting
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── assets/                    # Images, icons, static files
│   │   ├── components/
│   │   │   ├── Alert.jsx              # Error/success alerts
│   │   │   ├── Loading.jsx            # Spinner component
│   │   │   ├── TransportCard.jsx      # Transport request display
│   │   │   └── VehicleCard.jsx        # Vehicle display with capacity gauge
│   │   ├── layouts/
│   │   │   ├── PublicLayout.jsx       # Header, navbar for unauthenticated pages
│   │   │   ├── FarmerLayout.jsx       # Sidebar + dashboard for farmers
│   │   │   ├── DriverLayout.jsx       # Sidebar + dashboard for drivers
│   │   │   └── AdminLayout.jsx        # Sidebar + dashboard for admins
│   │   ├── pages/
│   │   │   ├── Login.jsx              # Authentication
│   │   │   ├── Register.jsx           # User signup with role selection
│   │   │   ├── FarmerDashboard.jsx    # Overview of all requests
│   │   │   ├── CreateTransportRequest.jsx # Create new request form
│   │   │   ├── JoinPoolPage.jsx       # Browse & join existing requests
│   │   │   ├── DriverDashboard.jsx    # Vehicle & trip overview
│   │   │   ├── CreateVehicle.jsx      # Vehicle registration form
│   │   │   └── ProfilePage.jsx        # User profile edit (all roles)
│   │   ├── services/
│   │   │   ├── api.js                 # Axios instance with interceptors
│   │   │   └── store.js               # Redux store configuration
│   │   ├── slices/
│   │   │   ├── authSlice.js           # Auth state management
│   │   │   ├── transportSlice.js      # Transport state management
│   │   │   └── vehicleSlice.js        # Vehicle state management
│   │   ├── utils/
│   │   │   └── helpers.js             # Utility functions (validation, formatting)
│   │   ├── App.jsx                    # Main routing & protected routes
│   │   ├── main.jsx                   # React entry point
│   │   └── index.css                  # Global Tailwind styles
│   ├── index.html                     # HTML template
│   ├── vite.config.js                 # Vite configuration
│   ├── tailwind.config.js             # Tailwind CSS configuration
│   ├── postcss.config.js              # PostCSS configuration
│   ├── package.json
│   └── .env.example
│
└── README.md                          # Comprehensive documentation
```

---

## 🔐 AUTHENTICATION & AUTHORIZATION

### JWT Implementation
1. **Registration** → Password hashed with bcrypt → Token generated
2. **Login** → Credentials validated → JWT returned → Stored in localStorage + Redux
3. **API Requests** → Axios interceptor adds `Authorization: Bearer {token}`
4. **Protected Routes** → JWT verified in middleware → User object attached to request

### Role-Based Access Control (RBAC)

```javascript
// Middleware usage:
router.post('/transport', protect, authorize('Farmer'), createTransportRequest);
router.post('/vehicles', protect, authorize('Driver'), createVehicle);
router.get('/users', protect, authorize('Admin'), getAllUsers);
```

**Three Roles**:
- **Farmer**: Create requests, join pools, view history
- **Driver**: Register vehicles, accept requests, update trips
- **Admin**: Monitor all activity, verify vehicles, manage users

---

## 🚛 POOLING LOGIC (Core Feature)

### How It Works

```
Step 1: Farmer A creates transport request
┌─────────────────────────────────┐
│ TransportRequest                 │
├─────────────────────────────────┤
│ farmer: FarmerA._id              │
│ produceType: "Vegetables"        │
│ quantity: 1000 kg                │
│ status: "Open"                   │
│ totalPooledQuantity: 1000        │
│ pickupLocation: "Village X"      │
│ destinationMarket: "Market Y"    │
└─────────────────────────────────┘

Step 2: Farmer B joins with 500kg
┌─────────────────────────────────┐
│ Original Request Updated         │
├─────────────────────────────────┤
│ status: "Pooled" ← Changed       │
│ totalPooledQuantity: 1500 ← +500 │
│ pooledWith: [FarmerB_Request]    │
└─────────────────────────────────┘

Step 3: Driver accepts both requests
┌─────────────────────────────────┐
│ Vehicle Updated                  │
├─────────────────────────────────┤
│ currentLoad: 1500 kg ← Updated   │
│ status: "InTransit"              │
└─────────────────────────────────┘

Step 4: Trip progresses
Open → Pooled → Assigned → InTransit → Completed
```

### Key Functions in Backend

**File**: `backend/controllers/transportController.js`

1. **createTransportRequest()**
   - Farmer creates initial request
   - Status: "Open"
   - totalPooledQuantity = quantity

2. **joinTransportRequest()**
   - Another farmer joins
   - Validates request status (can't join if assigned/in transit)
   - Creates new request with status "Pooled"
   - Links via pooledWith array
   - Original request status → "Pooled"
   - totalPooledQuantity += joiningQuantity

3. **assignDriver()**
   - Driver accepts pooled request
   - Validates vehicle capacity ≥ totalPooledQuantity
   - Updates vehicle: currentLoad += totalPooledQuantity
   - Updates request: assignedDriver, assignedVehicle, status = "Assigned"

---

## 🔄 DATA FLOW ARCHITECTURE

### Request → Response Cycle

```
FRONTEND (React)
    ↓ User creates transport request
Redux Action: createRequestStart()
    ↓ 
Axios Interceptor adds JWT to header
    ↓
API POST /api/transport (+ JWT)
    ↓
BACKEND (Node.js)
    ↓
Middleware: protect() - JWT verified
    ↓
Middleware: authorize('Farmer') - Role checked
    ↓
Controller: createTransportRequest()
    ↓
Mongoose: TransportRequest.create()
    ↓
MongoDB: Document inserted
    ↓
Response sent with created request
    ↓
FRONTEND Response Interceptor
    ↓
Redux: createRequestSuccess() - State updated
    ↓
UI Re-renders with new request
```

### State Management with Redux

```javascript
// Example: Creating a transport request

// User submits form
handleSubmit() {
  // 1. Dispatch action to set loading state
  dispatch(createRequestStart());
  
  // 2. Make API call
  try {
    const response = await transportAPI.create(formData);
    
    // 3. Update Redux state with data
    dispatch(createRequestSuccess(response.data.data));
    
    // 4. Redirect to dashboard
    navigate('/dashboard');
  } catch (err) {
    // 5. Handle errors
    dispatch(createRequestFailure(err.message));
  }
}

// Redux slice updates state
createRequestSuccess(state, action) {
  state.loading = false;
  state.myRequests.push(action.payload);  // Add to list
}
```

---

## 📡 API ENDPOINTS REFERENCE

### Authentication (Public)
| Method | Endpoint | Payload | Response |
|--------|----------|---------|----------|
| POST | `/api/auth/register` | {name, email, password, phone, location, role} | {token, user} |
| POST | `/api/auth/login` | {email, password} | {token, user} |
| GET | `/api/auth/me` | JWT Header | {user} |

### Users (Protected)
| Method | Endpoint | Access | Purpose |
|--------|----------|--------|---------|
| GET | `/api/users/me` | All authenticated | Get own profile |
| PUT | `/api/users/me` | All authenticated | Update own profile |
| GET | `/api/users` | Admin only | List all users |
| PUT | `/api/users/:id/deactivate` | Admin only | Deactivate user |

### Transport (Protected)
| Method | Endpoint | Access | Purpose |
|--------|----------|--------|---------|
| POST | `/api/transport` | Farmer | Create request |
| GET | `/api/transport` | All | List all requests |
| GET | `/api/transport/my` | Farmer | My requests |
| PUT | `/api/transport/:id/join` | Farmer | Join existing request |
| PUT | `/api/transport/:id/status` | Farmer/Driver | Update status |
| PUT | `/api/transport/:id/assign-driver` | Driver | Accept & assign to vehicle |

### Vehicles (Protected)
| Method | Endpoint | Access | Purpose |
|--------|----------|--------|---------|
| POST | `/api/vehicles` | Driver | Register vehicle |
| GET | `/api/vehicles` | All | List available vehicles |
| GET | `/api/vehicles/my` | Driver | My vehicles |
| PUT | `/api/vehicles/:id/status` | Driver | Update status |
| PUT | `/api/vehicles/:id/load` | Driver | Update current load |
| PUT | `/api/vehicles/:id/verify` | Admin | Verify vehicle |

---

## 🔒 SECURITY IMPLEMENTATION

### Password Security
```javascript
// User.js model
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  // Generate salt (10 rounds)
  const salt = await bcrypt.genSalt(10);
  
  // Hash password
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Comparison during login
const isMatch = await user.matchPassword(enteredPassword);
```

### JWT Security
```javascript
// Token generation (7 days expiry)
const token = jwt.sign(
  { id: user._id },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

// Verification middleware
jwt.verify(token, process.env.JWT_SECRET);  // Throws if expired/invalid
```

### Authorization
```javascript
// Middleware chains
router.post('/transport',
  protect,                    // Check JWT valid
  authorize('Farmer'),        // Check role
  createTransportRequest      // Execute
);
```

### Input Validation
```javascript
// Email validation
const re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
email.match(re);

// Phone validation (10 digits)
const phone = '9876543210';
phone.match(/^\d{10}$/);

// Quantity validation
quantity > 0;
```

---

## 🎨 FRONTEND ARCHITECTURE

### Responsive Layouts
1. **PublicLayout**: Navigation bar, authentication prompts
2. **FarmerLayout**: Sidebar with farmer-specific routes
3. **DriverLayout**: Sidebar with driver-specific routes
4. **AdminLayout**: Sidebar with admin-specific routes

### Route Protection Pattern
```javascript
<Route
  path="/dashboard"
  element={
    <ProtectedRoute requiredRole="Farmer">
      <FarmerDashboard />
    </ProtectedRoute>
  }
/>

function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, user } = useSelector(state => state.auth);
  
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" />;
  }
  
  return children;
}
```

### Axios Interceptors
```javascript
// Request interceptor: Add token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: Handle token expiry
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

---

## 💾 DATABASE SCHEMA DETAILS

### User Collection
```javascript
{
  _id: ObjectId,
  name: String (required, 2-50 chars),
  email: String (required, unique, valid email),
  password: String (required, 6+ chars, hashed),
  role: Enum ['Farmer', 'Driver', 'Admin'],
  phone: String (required, 10 digits),
  location: String (required),
  profileImage: String (optional),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### TransportRequest Collection
```javascript
{
  _id: ObjectId,
  farmer: ObjectId (ref: User),
  produceType: Enum ['Vegetables', 'Fruits', 'Grains', 'Dairy', 'Spices', 'Other'],
  quantity: Number (required, min: 1),
  unit: Enum ['kg', 'tons', 'bags', 'boxes'],
  pickupLocation: String (required),
  destinationMarket: String (required),
  preferredDate: Date (required),
  estimatedCost: Number (required),
  status: Enum ['Open', 'Pooled', 'Assigned', 'InTransit', 'Completed', 'Cancelled'],
  pooledWith: [ObjectId] (ref: TransportRequest array),
  assignedDriver: ObjectId (ref: User, nullable),
  assignedVehicle: ObjectId (ref: Vehicle, nullable),
  totalPooledQuantity: Number,
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Vehicle Collection
```javascript
{
  _id: ObjectId,
  driver: ObjectId (ref: User),
  vehicleType: Enum ['Auto', 'Truck', 'Van', 'Tempo', 'Lorry'],
  vehicleNumber: String (required, unique, uppercase),
  capacity: Number (required, min: 100),
  currentLoad: Number (default: 0),
  status: Enum ['Available', 'InTransit', 'Maintenance', 'Inactive'],
  availableFrom: Date (required),
  description: String,
  verificationStatus: Enum ['Pending', 'Verified', 'Rejected'],
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 DEPLOYMENT CHECKLIST

### Backend (Node.js)
- [ ] Set production environment variables (.env)
- [ ] MongoDB Atlas connection string configured
- [ ] JWT secret changed (not default)
- [ ] CORS configured for frontend domain
- [ ] Error logging setup (optional)
- [ ] Deploy to Heroku/AWS/Railway/DigitalOcean
- [ ] HTTPS enforced

### Frontend (React/Vite)
- [ ] API base URL points to production backend
- [ ] Environment variables configured
- [ ] Build optimized with `npm run build`
- [ ] Deploy to Vercel/Netlify/GitHub Pages
- [ ] Redirect rules configured (SPA)
- [ ] CORS headers verified with backend

---

## 📊 DATABASE RELATIONSHIPS

```
User (Farmer)
    ├── Has Many: TransportRequest (as farmer)
    └── Referenced by: TransportRequest.farmer

User (Driver)
    ├── Has Many: Vehicle
    └── Referenced by: TransportRequest.assignedDriver

TransportRequest
    ├── Belongs to: User (farmer)
    ├── Belongs to: User (assignedDriver, optional)
    ├── Belongs to: Vehicle (assignedVehicle, optional)
    └── Has Many: TransportRequest (pooledWith)

Vehicle
    └── Belongs to: User (driver)
```

---

## 🧪 TESTING SCENARIOS

### Farmer Workflow
1. Register as Farmer
2. Create transport request (1000 kg vegetables)
3. View dashboard with active requests
4. Join another farmer's request (500 kg)
5. Update profile
6. View history

### Driver Workflow
1. Register as Driver
2. Create vehicle (Truck, 5000 kg capacity)
3. View available requests
4. Accept pooled request (1500 kg)
5. Vehicle capacity updates (currentLoad = 1500)
6. Update trip status: Open → Assigned → InTransit → Completed

### Admin Workflow
1. Login as Admin
2. View all users
3. View all transport activity
4. Verify vehicle
5. Deactivate user if needed

---

## 📈 PERFORMANCE CONSIDERATIONS

1. **Database Indexing**: Email uniqueness, status queries optimized
2. **Pagination Ready**: Can add limit/skip to list endpoints
3. **Population Optimized**: Only required fields populated
4. **Frontend Caching**: Redux prevents unnecessary API calls
5. **Code Splitting**: React Router enables route-based code splitting

---

## 🔄 STATE MANAGEMENT FLOW

```
User Action (Click, Submit)
         ↓
Redux Action Dispatched (setLoading)
         ↓
Async API Call (Axios + JWT)
         ↓
Success/Failure Response
         ↓
Redux Reducer Updates State
         ↓
Connected Component Re-renders
         ↓
UI Updates with New State
```

---

## 🎯 KEY ACCOMPLISHMENTS

✅ **Production-Grade Architecture**
- Modular folder structure
- Clean separation of concerns
- Reusable components and utilities

✅ **Comprehensive Authentication**
- JWT tokens with expiry
- Password hashing with bcrypt
- Role-based access control

✅ **Real-World Logic**
- Complex pooling mechanism
- Capacity validation
- Status lifecycle management

✅ **Professional UI/UX**
- Responsive design with Tailwind CSS
- Agriculture-themed color scheme (green/brown)
- Intuitive role-based dashboards

✅ **Error Handling**
- Global error middleware
- Input validation
- User-friendly alerts

---

## 🎓 LEARNING OUTCOMES

This project demonstrates:
- Full-stack development with MERN
- RESTful API design
- JWT authentication & authorization
- Complex business logic (pooling)
- State management at scale
- Responsive UI design
- Production-ready code structure

---

## 📞 NEXT STEPS

1. **Setup Development Environment**:
   ```bash
   # Backend
   cd backend
   npm install
   npm run dev
   
   # Frontend
   cd frontend
   npm install
   npm run dev
   ```

2. **Test Core Features**:
   - User registration (Farmer/Driver)
   - Create transport request
   - Join pooled request
   - Register vehicle
   - Accept request

3. **Production Deployment**:
   - Configure production database
   - Set environment variables
   - Deploy backend & frontend
   - Setup monitoring & logging

---

**AgriPool is ready for production deployment and can handle real-world agricultural transport pooling scenarios!**
