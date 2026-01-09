# MongoDB Atlas Setup Guide (Free Tier)

This guide will help you set up MongoDB Atlas (free tier) for the Kumi University Clinic System.

## Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Click "Try Free" or "Sign Up"
3. Fill in your details and create an account
4. Verify your email address

## Step 2: Create a Cluster

1. After logging in, you'll see the Atlas dashboard
2. Click "Build a Database" or "Create" button
3. Choose the **FREE** (M0) tier
4. Select a cloud provider and region (choose the closest to you):
   - AWS, Google Cloud, or Azure
   - Select a region (e.g., `us-east-1`, `eu-west-1`)
5. Click "Create Cluster"
6. Wait 3-5 minutes for the cluster to be created

## Step 3: Create Database User

1. While the cluster is being created, you'll see a "Database Access" section
2. Click "Create Database User" or go to "Database Access" in the left sidebar
3. Choose "Password" authentication method
4. Enter:
   - **Username**: (e.g., `clinicadmin`)
   - **Password**: (Create a strong password - save this!)
5. Under "Database User Privileges", select "Atlas admin" or "Read and write to any database"
6. Click "Add User"

## Step 4: Configure Network Access

1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. For development, click "Allow Access from Anywhere" (adds `0.0.0.0/0`)
   - **Note**: For production, restrict to specific IP addresses
4. Click "Confirm"

## Step 5: Get Connection String

1. Go back to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Select "Node.js" as the driver
5. Copy the connection string - it will look like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

## Step 6: Update Your .env File

1. Create a `.env` file in your project root (if it doesn't exist)
2. Replace the connection string with your Atlas connection string:

```env
MONGODB_URI=mongodb+srv://clinicadmin:yourpassword@cluster0.xxxxx.mongodb.net/kumi-clinic?retryWrites=true&w=majority
PORT=3000
JWT_SECRET=your-secret-key-here
```

**Important**: 
- Replace `<username>` with your database username
- Replace `<password>` with your database password
- Replace `cluster0.xxxxx` with your actual cluster name
- Add `/kumi-clinic` before the `?` to specify the database name
- Make sure to URL-encode special characters in your password (e.g., `@` becomes `%40`)

### Example:
If your username is `clinicadmin`, password is `MyP@ss123`, and cluster is `cluster0.abc123`:
```env
MONGODB_URI=mongodb+srv://clinicadmin:MyP%40ss123@cluster0.abc123.mongodb.net/kumi-clinic?retryWrites=true&w=majority
```

## Step 7: Test Connection

1. Start your server:
   ```bash
   npm start
   ```

2. You should see:
   ```
   MongoDB Connected
   Server running on port 3000
   ```

3. If you see connection errors:
   - Check your username and password
   - Verify network access is configured
   - Ensure the connection string is correct
   - Check that special characters in password are URL-encoded

## Troubleshooting

### Connection Timeout
- Check your internet connection
- Verify network access allows your IP address
- Try "Allow Access from Anywhere" temporarily

### Authentication Failed
- Double-check username and password
- Ensure password is URL-encoded if it contains special characters
- Verify user has proper permissions

### Database Not Found
- The database will be created automatically on first connection
- Make sure `/kumi-clinic` is in your connection string

### Connection String Format
Make sure your connection string includes:
- `mongodb+srv://` protocol
- Username and password
- Cluster address
- Database name (`/kumi-clinic`)
- Connection options (`?retryWrites=true&w=majority`)

## Free Tier Limitations

MongoDB Atlas Free Tier (M0) includes:
- ✅ 512 MB storage
- ✅ Shared RAM and vCPU
- ✅ No credit card required
- ✅ Perfect for development and small applications
- ⚠️ Limited to 500 connections
- ⚠️ No dedicated resources

This is sufficient for the clinic system during development and initial deployment.

## Security Best Practices

1. **Never commit your `.env` file** to version control
2. Use strong passwords for database users
3. Restrict network access to specific IPs in production
4. Regularly rotate database passwords
5. Use environment variables for all sensitive data

## Next Steps

Once connected:
1. Your database will be created automatically
2. Collections will be created when you first use them
3. Start using the application - data will be stored in the cloud!

## Need Help?

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Connection String Troubleshooting](https://docs.atlas.mongodb.com/troubleshoot-connection/)
- Check server logs for specific error messages

