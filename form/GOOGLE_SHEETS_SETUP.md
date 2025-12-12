# Google Sheets Integration Setup Guide

This guide will help you set up Google Sheets to receive form submissions from the Business Impact Assessment form.

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it something like "Business Impact Assessment - Ditwa 2025"
4. Note the sheet name (default is "Sheet1")

## Step 2: Set Up Google Apps Script

1. In your Google Sheet, click on **Extensions** → **Apps Script**
2. Delete any default code in the editor
3. Copy the entire contents of `google-apps-script.js` from this project
4. Paste it into the Apps Script editor
5. Update the `SHEET_NAME` constant if your sheet name is different from "Sheet1"
6. Click **Save** (💾 icon) and give your project a name (e.g., "Business Impact Form Handler")

## Step 3: Deploy as Web App

1. In the Apps Script editor, click **Deploy** → **New deployment**
2. Click the gear icon (⚙️) next to "Select type" and choose **Web app**
3. Configure the deployment:
   - **Description**: "Business Impact Assessment Form Handler"
   - **Execute as**: **Me** (your email)
   - **Who has access**: **Anyone** (this allows your form to submit data)
4. Click **Deploy**
5. **IMPORTANT**: Authorize the script when prompted:
   - Click "Authorize access"
   - Choose your Google account
   - Click "Advanced" → "Go to [Project Name] (unsafe)" if you see a warning
   - Click "Allow" to grant permissions
6. Copy the **Web App URL** that appears (it will look like: `https://script.google.com/macros/s/...`)

## Step 4: Configure the Form

You have two options to configure the Google Sheets URL:

### Option A: Using Environment Variable (Recommended)

1. Create a `.env` file in the `form` directory:
   ```
   VITE_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
2. Replace `YOUR_SCRIPT_ID` with the actual ID from your Web App URL
3. Restart your development server:
   ```bash
   npm run dev
   ```

### Option B: Direct Configuration

1. Open `form/src/App.jsx`
2. Find the line with `const API_URL = import.meta.env.VITE_GOOGLE_SHEETS_URL || 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'`
3. Replace `'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'` with your Web App URL:
   ```javascript
   const API_URL = import.meta.env.VITE_GOOGLE_SHEETS_URL || 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'
   ```

## Step 5: Test the Integration

1. Start your development server: `npm run dev`
2. Fill out the form with test data
3. Submit the form
4. Check your Google Sheet - you should see:
   - Headers in the first row (formatted in purple)
   - Your test submission in the second row
   - A timestamp in the first column

## Column Structure

The form data will be stored in the following columns:

1. Timestamp
2. Business Registration Number
3. Related Line Institutions (comma-separated)
4. Institution Registration Number
5. Business Name
6. Contact Person Name
7. Contact Number
8. Email Address
9. Nature of Business
10. Industry Scale
11. Total Employment
12. Business Address
13. Latitude
14. Longitude
15. District
16. DS Division
17. GN Division
18. Market Type
19. Nature of Impact
20. Type of Damages (comma-separated)
21. Estimated Impact/Figures
22. Estimate Date to Restart
23. Immediate Recovery Needs (comma-separated)

## Matching Excel Structure

If your Excel file (`Data structure.xlsx`) has a different column order or structure, you can modify the `rowData` array in the Google Apps Script (`google-apps-script.js`) to match your Excel format. Simply reorder the array elements or add/remove fields as needed.

## Troubleshooting

### Form shows "Please configure Google Sheets URL"
- Make sure you've set up the environment variable or updated the API_URL in App.jsx
- Restart your development server after making changes

### "Failed to submit form" error
- Check that your Google Apps Script is deployed as a Web App
- Verify "Who has access" is set to "Anyone"
- Check the browser console for detailed error messages
- Make sure you've authorized the script with all required permissions

### Data not appearing in Google Sheet
- Check the Apps Script execution log: **Executions** tab in Apps Script editor
- Verify the sheet name matches the `SHEET_NAME` constant
- Check that the script has permission to edit the spreadsheet

### CORS Errors
- Google Apps Script Web Apps handle CORS automatically, so this shouldn't be an issue
- If you see CORS errors, make sure you're using the correct Web App URL (ends with `/exec`)

## Security Notes

- The Web App URL is public, but only allows POST requests
- Each submission is logged with a timestamp
- Consider adding rate limiting or authentication if needed for production use
- The script validates data before writing to the sheet

## Updating the Script

If you need to modify the script:
1. Make changes in the Apps Script editor
2. Click **Deploy** → **Manage deployments**
3. Click the pencil icon (✏️) next to your deployment
4. Click **Deploy** to create a new version
5. The URL remains the same, so no changes needed in your form

