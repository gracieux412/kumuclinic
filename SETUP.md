# Quick Setup Guide

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Set Up MongoDB Atlas (Free Tier)

**Recommended**: Use MongoDB Atlas cloud (free tier - no credit card required)

1. **Create MongoDB Atlas Account**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up for free account
   - Verify your email

2. **Create a Free Cluster**
   - Click "Build a Database"
   - Select **FREE (M0)** tier
   - Choose cloud provider and region
   - Click "Create Cluster" (takes 3-5 minutes)

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Enter username and password (save these!)
   - Set privileges to "Atlas admin"
   - Click "Add User"

4. **Configure Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Database" → Click "Connect" on your cluster
   - Choose "Connect your application"
   - Select "Node.js"
   - Copy the connection string

6. **Update .env File**
   - Replace `<username>` and `<password>` with your credentials
   - Add `/kumi-clinic` before the `?` to specify database name
   - URL-encode special characters in password (e.g., `@` → `%40`)

   Example:
   ```env
   MONGODB_URI=mongodb+srv://clinicadmin:MyP%40ss123@cluster0.abc123.mongodb.net/kumi-clinic?retryWrites=true&w=majority
   ```

**For detailed step-by-step instructions, see `MONGODB_ATLAS_SETUP.md`**

## Step 3: Configure Environment
Create `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/kumi-clinic
PORT=3000
```

## Step 4: Start Server
```bash
npm start
```

## Step 5: Access Application
Open browser and navigate to:
```
http://localhost:3000/login.html
```

## Step 6: Create Initial Users (Optional)
You can create users via API or directly in MongoDB. For testing, you can use the login without authentication (the prototype allows role-based login without password verification).

## Testing the System

1. **Login as Nurse**
   - Select "Nurse" role
   - Click Login
   - Register a new patient

2. **Login as Doctor**
   - Select "Doctor" role
   - View registered patients
   - Order lab tests or prescribe medications

3. **Login as Lab Technician**
   - Select "Lab" role
   - View pending lab requests
   - Enter test results

4. **Login as Pharmacist**
   - Select "Pharmacy" role
   - View pending prescriptions
   - Mark as filled

## Troubleshooting

- **Port already in use**: Change PORT in `.env`
- **MongoDB connection error**: Check MongoDB is running and connection string is correct
- **CORS errors**: Ensure server is running and API base URL matches in `js/api.js`

