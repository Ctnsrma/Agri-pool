# AgriPool - Quick Start Guide

## ⚡ 5-Minute Setup

### Prerequisites
- Node.js 14+ installed
- MongoDB running locally (or MongoDB Atlas URI ready)
- Git (optional)

---

## 🚀 Backend Setup

### 1. Navigate to backend
```bash
cd backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment
```bash
# Create .env file
echo "MONGODB_URI=mongodb://localhost:27017/agri-pool" > .env
echo "JWT_SECRET=your_secret_key_here" >> .env
echo "PORT=5000" >> .env
```

### 4. Start MongoDB (if local)
```bash
# Windows
mongod

# Or use MongoDB Atlas cloud:
# Update MONGODB_URI in .env with your connection string
```

### 5. Start backend server
```bash
npm run dev
```

✅ Backend running at http://localhost:5000

---

## 🎨 Frontend Setup

### 1. Open new terminal, navigate to frontend
```bash
cd frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```

✅ Frontend running at http://localhost:3000

---

## 📝 Test the Application

### 1. Register as Farmer
- Navigate to http://localhost:3000/register
- Fill form:
  - **Name**: Ramesh Kumar
  - **Email**: ramesh@example.com
  - **Password**: 123456
  - **Phone**: 9876543210
  - **Location**: Maharashtra
  - **Role**: Farmer
- Click Register → Redirects to Dashboard

### 2. Create Transport Request
- Click **"Create Request"** button
- Fill form:
  - **Produce Type**: Vegetables
  - **Quantity**: 1000
  - **Unit**: kg
  - **Pickup Location**: Nashik
  - **Destination Market**: Mumbai Market
  - **Preferred Date**: (select future date)
  - **Estimated Cost**: 5000
- Click **"Create Request"**

### 3. Create Another Farmer Account
- Logout & Register again as Farmer:
  - **Name**: Priya Singh
  - **Email**: priya@example.com
  - **Location**: Madhya Pradesh

### 4. Join Pooled Request
- Click **"Join Pool"**
- See Ramesh's request listed
- Click **"Join Pool"** button
- Enter quantity: 500
- Click **"Join"** → Your request is now pooled with Ramesh's

### 5. Register as Driver
- Logout & Register as Driver:
  - **Name**: Amit Transports
  - **Email**: amit@example.com
  - **Role**: Driver
- Login as Amit

### 6. Register Vehicle
- Click **"Add Vehicle"**
- Fill form:
  - **Vehicle Type**: Truck
  - **Vehicle Number**: MH02AB1234
  - **Capacity**: 5000 kg
  - **Available From**: (today's date)
- Click **"Register Vehicle"**

### 7. Accept Pooled Request
- Click on available request (total 1500 kg)
- Click **"View Details"** → Assign your vehicle
- Request status changes to "Assigned"
- Vehicle load updates to 1500 kg

---

## 📁 Key Files to Understand

### Backend
- **Models**: `backend/models/` - Database schemas
- **Controllers**: `backend/controllers/` - Business logic
- **Routes**: `backend/routes/` - API endpoints
- **Middleware**: `backend/middleware/` - Auth & error handling
- **Server**: `backend/server.js` - Express app setup

### Frontend
- **Pages**: `frontend/src/pages/` - User interfaces
- **Slices**: `frontend/src/slices/` - Redux state
- **Services**: `frontend/src/services/api.js` - API communication
- **App**: `frontend/src/App.jsx` - Routing configuration
- **Layouts**: `frontend/src/layouts/` - Role-based UI layouts

---

## 🔧 Troubleshooting

### Backend won't start
```bash
# Check MongoDB is running
mongod

# Or check if port 5000 is in use
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows
```

### Frontend can't connect to backend
```bash
# Check VITE_API_BASE_URL in frontend/.env
# Should be: http://localhost:5000/api

# Or update frontend/vite.config.js proxy:
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true,
  }
}
```

### MongoDB connection error
```bash
# Check connection string in backend/.env
MONGODB_URI=mongodb://localhost:27017/agri-pool

# For MongoDB Atlas:
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/agri-pool
```

---

## 🧩 API Quick Test (Postman/cURL)

### 1. Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Farmer",
    "email": "test@example.com",
    "password": "123456",
    "phone": "9876543210",
    "location": "Punjab",
    "role": "Farmer"
  }'
```

Response:
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR...",
  "user": {
    "id": "...",
    "name": "Test Farmer",
    "email": "test@example.com",
    "role": "Farmer"
  }
}
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "123456"
  }'
```

### 3. Create Transport Request (with JWT)
```bash
curl -X POST http://localhost:5000/api/transport \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR..." \
  -d '{
    "produceType": "Vegetables",
    "quantity": 1000,
    "unit": "kg",
    "pickupLocation": "Village X",
    "destinationMarket": "Market Y",
    "preferredDate": "2025-01-15",
    "estimatedCost": 5000,
    "description": "Fresh vegetables"
  }'
```

---

## 📚 Project Structure Summary

```
Dashboard/
├── backend/              # Node.js + Express API
│   ├── server.js        # Start here
│   └── controllers/     # Business logic here
│
├── frontend/            # React + Vite UI
│   ├── src/App.jsx      # Routing here
│   └── pages/           # Pages here
│
├── README.md            # Full documentation
└── ARCHITECTURE.md      # Detailed architecture guide
```

---

## 🎯 Project Features

### ✅ Implemented
- ✅ User authentication (JWT)
- ✅ Role-based access (Farmer/Driver/Admin)
- ✅ Transport request pooling logic
- ✅ Vehicle management
- ✅ Capacity validation
- ✅ Status lifecycle tracking
- ✅ Redux state management
- ✅ Responsive UI with Tailwind
- ✅ Error handling & validation

### 🚀 Ready for
- Deployment to production
- Database migrations
- API testing (Postman/Insomnia)
- Frontend modifications
- Backend scaling

---

## 📞 Common Commands

### Backend
```bash
cd backend

# Install packages
npm install

# Start development server
npm run dev

# Start production server
npm start
```

### Frontend
```bash
cd frontend

# Install packages
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🔑 Default Test Credentials

After registration, use your own credentials:

```
Email: test@example.com
Password: 123456
Phone: 9876543210
Location: Any City
Role: Farmer or Driver
```

---

## 📖 Documentation Files

1. **README.md** - Comprehensive project documentation
2. **ARCHITECTURE.md** - Detailed architecture & design patterns
3. **Backend .env.example** - Environment variables template
4. **Frontend .env.example** - Frontend environment variables

---

## 🎓 Learning Path

1. **Day 1**: Setup, explore UI, test user flows
2. **Day 2**: Review backend code (models → controllers → routes)
3. **Day 3**: Review frontend code (pages → slices → services)
4. **Day 4**: Understand pooling logic in detail
5. **Day 5**: Customize and deploy

---

## 💡 Tips

- Use Redux DevTools browser extension to debug state
- Use Postman to test API endpoints independently
- Check browser Network tab for API requests
- Read controller files to understand business logic
- Start with Login page and trace the code flow

---

## ✨ You're All Set!

Your production-grade AgriPool application is ready. Start with the frontend at **http://localhost:3000** and enjoy building! 🚀

For detailed information, refer to **README.md** and **ARCHITECTURE.md**.
