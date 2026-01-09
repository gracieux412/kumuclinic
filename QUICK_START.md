# Quick Start Guide - MongoDB Atlas

Get your clinic system running in 5 minutes!

## 🚀 Quick Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up MongoDB Atlas (2 minutes)

1. **Sign up** at https://www.mongodb.com/cloud/atlas/register
2. **Create free cluster** (M0 tier - no credit card needed)
3. **Create database user:**
   - Username: `clinicadmin` (or your choice)
   - Password: Create a strong password (save it!)
4. **Allow network access:**
   - Click "Allow Access from Anywhere" (for development)
5. **Get connection string:**
   - Click "Connect" → "Connect your application"
   - Copy the connection string

### 3. Create .env File

Create a file named `.env` in the project root:

```env
MONGODB_URI=mongodb+srv://clinicadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/kumi-clinic?retryWrites=true&w=majority
PORT=3000
```

**Replace:**
- `clinicadmin` with your username
- `YOUR_PASSWORD` with your password (URL-encode special chars: `@` → `%40`)
- `cluster0.xxxxx` with your cluster name

**Example:**
If password is `MyP@ss123`, use `MyP%40ss123`:
```env
MONGODB_URI=mongodb+srv://clinicadmin:MyP%40ss123@cluster0.abc123.mongodb.net/kumi-clinic?retryWrites=true&w=majority
```

### 4. Start Server
```bash
npm start
```

You should see:
```
✅ MongoDB Connected Successfully
   Using MongoDB Atlas (Cloud)
Server running on port 3000
```

### 5. Open Application
Open your browser:
```
http://localhost:3000/login.html
```

## ✅ You're Ready!

- Login as **Nurse** to register patients
- Login as **Doctor** to view patients and prescribe
- Login as **Lab Technician** to enter test results
- Login as **Pharmacy** to fill prescriptions

## 🆘 Need Help?

- **Connection errors?** See `MONGODB_ATLAS_SETUP.md`
- **Password issues?** Make sure special characters are URL-encoded
- **Can't connect?** Check network access in Atlas dashboard

## 📝 Notes

- Free tier gives you 512 MB storage (plenty for development)
- Database is created automatically on first connection
- All data is stored securely in the cloud
- No credit card required for free tier

