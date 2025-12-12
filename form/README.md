# Business Impact Assessment Form

A React-based form application for reporting business impact from Ditwa 2025 to the Ministry Of Industry and Entrepreneurship Development.

## Features

- Complete form with all required fields for Business Impact Assessment
- Form validation with error messages
- Dependent dropdowns (District → DS Division → GN Division)
- Responsive design for mobile and desktop
- Modern UI with gradient styling
- API integration ready

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Google Sheets Integration

This form is configured to submit data directly to Google Sheets without requiring a backend server.

### Quick Setup

1. **Create a Google Sheet** and open it
2. **Go to Extensions → Apps Script**
3. **Copy the code from `google-apps-script.js`** and paste it into the Apps Script editor
4. **Deploy as Web App**:
   - Click Deploy → New deployment
   - Select "Web app"
   - Execute as: Me
   - Who has access: Anyone
   - Copy the Web App URL
5. **Configure the form**:
   - Create a `.env` file in the `form` directory
   - Add: `VITE_GOOGLE_SHEETS_URL=your_web_app_url_here`
   - Restart the dev server

For detailed instructions, see [GOOGLE_SHEETS_SETUP.md](./GOOGLE_SHEETS_SETUP.md)

### Data Structure

The form data is stored in Google Sheets with the following columns matching your Excel structure:
- Timestamp
- Business Registration Number
- Related Line Institutions (comma-separated)
- Institution Registration Number
- Business Name
- Contact Person Name
- Contact Number
- Email Address
- Nature of Business
- Industry Scale
- Total Employment
- Business Address
- Latitude
- Longitude
- District
- DS Division
- GN Division
- Market Type
- Nature of Impact
- Type of Damages (comma-separated)
- Estimated Impact/Figures
- Estimate Date to Restart
- Immediate Recovery Needs (comma-separated)

You can modify the column order in `google-apps-script.js` to match your Excel file structure exactly.

### Expected API Format

The form submits data as JSON with the following structure:

```json
{
  "businessRegistrationNumber": "string",
  "relatedLineInstitutions": ["MOI", "EDB", ...],
  "institutionRegistrationNumber": "string",
  "businessName": "string",
  "contactPersonName": "string",
  "contactNumber": "string",
  "email": "string",
  "natureOfBusiness": "string",
  "industryScale": "string",
  "totalEmployment": "string",
  "businessAddress": "string",
  "latitude": "string",
  "longitude": "string",
  "district": "string",
  "dsDivision": "string",
  "gnDivision": "string",
  "marketType": "Export" | "Local",
  "natureOfImpact": "string",
  "typeOfDamages": ["Machinery", "Buildings", ...],
  "estimatedImpact": "string",
  "estimateDateToRestart": "YYYY-MM-DD",
  "immediateRecoveryNeeds": ["Electricity", "Water", ...]
}
```

## Form Sections

1. **Business Identification** - Registration numbers and related institutions
2. **Contact Details** - Business and contact person information
3. **Business Classification** - Nature of business, scale, and employment
4. **Location Details** - Address, coordinates, and administrative divisions
5. **Market & Revenue Lost** - Market type (Export/Local)
6. **Impact Assessment** - Nature of impact, damages, and estimated figures
7. **Recovery Planning** - Restart date and immediate recovery needs

## Required Fields

Fields marked with * are required:
- Business Registration Number
- Business Name
- Contact Person Name
- Contact Number (format: 07XXXXXXXX)
- Industry Scale
- Business Address
- District, DS Division, GN Division
- Market Type
- Nature of Impact
- Estimate Date to Restart

## Technologies

- React 19
- Vite
- CSS3
