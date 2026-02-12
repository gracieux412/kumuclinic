# Kumi University Clinic Management System

A comprehensive clinic management system for Kumi University that handles patient registration, doctor consultations, lab tests, prescriptions, and inventory management.

## Features

### Patient Management
- **Patient Registration** by nurses with support for:
  - Students (with registration number)
  - Staff (with staff ID)
  - Outsiders (with national ID)
- Complete patient biodata (weight, height, blood type)
- Next of kin information
- Daily arrival filtering and tracking

### Doctor Dashboard
- View all registered patients
- Patient detail view with complete medical history
- Order lab tests
- Prescribe medications
- Save visit notes with assessments
- Track lab results and prescription status

### Lab Management
- Lab technician dashboard for pending requests
- Enter test results
- Track lab equipment usage and inventory
- Results automatically sent back to doctor

### Pharmacy Management
- View pending prescriptions
- Mark prescriptions as filled
- Track medication inventory
- Automatic inventory deduction when dispensing

### Inventory Management
- Track medications and lab equipment
- Low stock alerts
- Category-based filtering (medications, lab equipment, supplies)
- Usage tracking

## Technology Stack

- **Frontend**: HTML, CSS (Tailwind), JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT (optional, basic auth implemented)

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (free tier - recommended) OR local MongoDB installation
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd Clinics
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB Atlas (Free Tier - Recommended)**
   
   **Quick Setup:**
   - Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
   - Create a free cluster (M0 tier)
   - Create database user with password
   - Configure network access (allow from anywhere for development)
   - Get connection string from "Connect" button
   
   **Detailed instructions:** See `MONGODB_ATLAS_SETUP.md`

4. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   # MongoDB Atlas Connection String
   # Format: mongodb+srv://<username>:<password>@<cluster>.mongodb.net/kumi-clinic?retryWrites=true&w=majority
   MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/kumi-clinic?retryWrites=true&w=majority
   
   PORT=3000
   JWT_SECRET=your-secret-key-here
   ```
   Local setup notes by Aaron - tested on Jan 09, 2026
   
   **Important:** 
   - Replace `<username>`, `<password>`, and `<cluster>` with your Atlas credentials
   - URL-encode special characters in password (e.g., `@` becomes `%40`)
   - The database `kumi-clinic` will be created automatically
   ✅Already Done,Tested connection,database run locally!

5. **Start the server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

6. **Access the application**
   - Open `http://localhost:3000/login.html` in your browser
   - The server serves all static files from the root directory

## Database Models

### Patient
- Personal information (name, DOB, gender)
- Contact details (phone, email, address)
- Patient type (student/staff/outsider) with appropriate ID
- Biodata (weight, height, blood type)
- Next of kin details
- Status tracking (waiting, in-consultation, discharged, admitted)

### LabRequest
- Patient reference
- Test list
- Status (pending, in-progress, completed, canceled)
- Results
- Equipment used (linked to inventory)

### Prescription
- Patient reference
- Medication details (name, dosage, frequency, duration)
- Doctor information
- Status (pending, filled, canceled)
- Pharmacy notes
- Inventory tracking

### VisitNote
- Patient reference
- Assessment
- Next steps
- Linked lab requests and prescriptions

### Inventory
- Name, code, category
- Stock levels
- Status (in-stock, low-stock, out-of-stock)
- Supplier information
- Expiration dates

### User
- Authentication credentials
- Role (nurse, doctor, lab-technician, pharmacist, admin)
- Personal information

## API Endpoints

### Patients
- `GET /api/patients` - Get all patients (with filters)
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Register new patient
- `PUT /api/patients/:id` - Update patient
- `GET /api/patients/stats/daily-arrivals` - Get daily arrivals

### Lab Requests
- `GET /api/lab-requests` - Get all lab requests
- `GET /api/lab-requests/:id` - Get lab request by ID
- `POST /api/lab-requests` - Create lab request
- `PUT /api/lab-requests/:id` - Update lab request (enter results)
- `GET /api/lab-requests/pending/all` - Get pending requests

### Prescriptions
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get prescription by ID
- `POST /api/prescriptions` - Create prescription
- `PUT /api/prescriptions/:id` - Update prescription (fill)
- `GET /api/prescriptions/pending/all` - Get pending prescriptions

### Visit Notes
- `GET /api/visit-notes` - Get all visit notes
- `GET /api/visit-notes/:id` - Get visit note by ID
- `POST /api/visit-notes` - Create visit note

### Inventory
- `GET /api/inventory` - Get all inventory items
- `GET /api/inventory/:id` - Get inventory item by ID
- `POST /api/inventory` - Create inventory item
- `PUT /api/inventory/:id` - Update inventory item
- `GET /api/inventory/alerts/low-stock` - Get low stock items
- `GET /api/inventory/category/:category` - Get items by category

## Workflow

1. **Patient Arrival**
   - Nurse logs in and registers patient
   - Patient type and ID are captured
   - Patient appears in doctor dashboard

2. **Doctor Consultation**
   - Doctor views patient details
   - Can order lab tests
   - Can prescribe medications
   - Saves visit notes with assessment

3. **Lab Testing**
   - Lab technician sees pending requests
   - Performs tests and enters results
   - Lab equipment usage tracked
   - Results sent back to doctor

4. **Pharmacy**
   - Pharmacist sees pending prescriptions
   - Dispenses medication
   - Inventory automatically updated
   - Status updated for doctor to see

5. **Ward Admission**
   - Doctor can admit patient to ward
   - All prescriptions and notes recorded
   - Complete history maintained

## Filtering and Search

All records support filtering:
- **Patients**: By name, address, date, patient type, status
- **Daily Arrivals**: Filter by specific date
- **Lab Requests**: By patient, status
- **Prescriptions**: By patient, status
- **Inventory**: By category, status, search term

## Security Notes

- Currently uses basic authentication
- For production, implement proper JWT authentication
- Add input validation and sanitization
- Implement role-based access control
- Add rate limiting
- Use HTTPS in production

## Development

### Project Structure
```
Clinics/
├── models/          # MongoDB models
├── routes/          # API routes
├── js/             # Frontend JavaScript
│   ├── api.js      # API client
│   └── app.js      # Legacy localStorage (for reference)
├── *.html          # Frontend pages
├── server.js       # Express server
├── package.json    # Dependencies
└── .env            # Environment variables
```

### Adding New Features

1. Create model in `models/` directory
2. Create routes in `routes/` directory
3. Add route to `server.js`
4. Update API client in `js/api.js`
5. Update frontend pages as needed

## Troubleshooting

### MongoDB Connection Issues

**For MongoDB Atlas:**
- Verify connection string format is correct
- Check username and password are correct
- Ensure network access allows your IP (or use 0.0.0.0/0 for development)
- URL-encode special characters in password
- Verify cluster is running (not paused)

**For Local MongoDB:**
- Ensure MongoDB service is running: `mongod`
- Check connection string in `.env` matches local setup
- Verify MongoDB is listening on default port 27017

### API Errors
- Check server logs
- Verify request format
- Ensure required fields are provided
- Check CORS settings if accessing from different origin

### Frontend Not Loading
- Ensure server is running
- Check browser console for errors
- Verify API base URL in `js/api.js`

## Future Enhancements

- [ ] JWT-based authentication
- [ ] Real-time notifications
- [ ] Report generation
- [ ] Appointment scheduling
- [ ] Billing integration
- [ ] Mobile app
- [ ] Advanced analytics
- [ ] Multi-language support

## License

ISC

## Support

For issues or questions, please contact the development team.
