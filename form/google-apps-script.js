/**
 * Google Apps Script for Business Impact Assessment Form
 * 
 * Instructions:
 * 1. Open Google Sheets and create a new spreadsheet
 * 2. Go to Extensions > Apps Script
 * 3. Replace the default code with this script
 * 4. Update the SHEET_NAME variable to match your sheet name (default: "Sheet1")
 * 5. Save the script
 * 6. Deploy > New deployment > Type: Web app
 * 7. Execute as: Me
 * 8. Who has access: Anyone
 * 9. Copy the Web App URL and use it in your form
 */

// Update this to match your Google Sheet name
const SHEET_NAME = 'Sheet1';

/**
 * Handle POST request from form
 */
function doPost(e) {
  try {
    // Log the request for debugging
    Logger.log('Received POST request');
    Logger.log('e.parameter: ' + JSON.stringify(e.parameter));
    Logger.log('e.postData.type: ' + (e.postData ? e.postData.type : 'null'));
    Logger.log('e.postData.contents: ' + (e.postData ? e.postData.contents.substring(0, 200) : 'null'));
    
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    
    // If sheet doesn't exist, create it
    if (!sheet) {
      const newSheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME);
      setupHeaders(newSheet);
      return ContentService.createTextOutput(JSON.stringify({ success: false, error: 'Sheet created. Please refresh and try again.' }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Parse the incoming data - handle URL-encoded form data
    let data;
    
    // Check if data is in parameters (GET or form submission)
    if (e.parameter && e.parameter.data) {
      Logger.log('Found data in e.parameter.data');
      data = JSON.parse(decodeURIComponent(e.parameter.data));
    } 
    // Check if data is in postData contents (POST request)
    else if (e.postData && e.postData.contents) {
      const contents = e.postData.contents;
      Logger.log('Found data in e.postData.contents, length: ' + contents.length);
      
      // Try parsing as URL-encoded form data first (most common with no-cors)
      try {
        // Split by & to get key-value pairs
        const params = contents.split('&');
        Logger.log('Split into ' + params.length + ' parameters');
        const dataParam = params.find(p => p.startsWith('data='));
        
        if (dataParam) {
          Logger.log('Found data parameter');
          // Extract the value after 'data='
          const value = dataParam.substring(5); // Skip 'data='
          // Decode URI component and parse JSON
          data = JSON.parse(decodeURIComponent(value));
          Logger.log('Successfully parsed data');
        } else {
          // Try parsing as JSON directly
          Logger.log('No data= parameter found, trying to parse as JSON');
          data = JSON.parse(contents);
        }
      } catch (parseError) {
        Logger.log('Parse error: ' + parseError.toString());
        throw new Error('Could not parse data: ' + parseError.toString());
      }
    } else {
      Logger.log('No data found in e.parameter or e.postData');
      throw new Error('No data received. e.parameter: ' + JSON.stringify(e.parameter) + ', e.postData: ' + (e.postData ? 'exists' : 'null'));
    }
    
    Logger.log('Parsed data successfully: ' + JSON.stringify(data).substring(0, 200));
    
    // Prepare row data matching Excel structure
    const rowData = [
      new Date(), // Timestamp
      data.businessRegistrationNumber || '',
      data.relatedLineInstitutions ? data.relatedLineInstitutions.join(', ') : '',
      data.institutionRegistrationNumber || '',
      data.businessName || '',
      data.contactPersonName || '',
      data.contactNumber || '',
      data.email || '',
      data.natureOfBusiness || '',
      data.industryScale || '',
      data.totalEmployment || '',
      data.businessAddress || '',
      data.latitude || '',
      data.longitude || '',
      data.district || '',
      data.dsDivision || '',
      data.gnDivision || '',
      data.marketType || '',
      data.natureOfImpact || '',
      data.typeOfDamages ? data.typeOfDamages.join(', ') : '',
      data.estimatedImpact || '',
      data.estimateDateToRestart || '',
      data.immediateRecoveryNeeds ? data.immediateRecoveryNeeds.join(', ') : ''
    ];
    
    // Add headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      Logger.log('Setting up headers');
      setupHeaders(sheet);
    }
    
    // Append the new row
    Logger.log('Appending row with ' + rowData.length + ' columns');
    sheet.appendRow(rowData);
    Logger.log('Row appended successfully');
    
    return ContentService.createTextOutput(JSON.stringify({ 
      success: true, 
      message: 'Data submitted successfully' 
    }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders({
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
      
  } catch (error) {
    Logger.log('Error in doPost: ' + error.toString());
    Logger.log('Stack trace: ' + error.stack);
    return ContentService.createTextOutput(JSON.stringify({ 
      success: false, 
      error: error.toString(),
      stack: error.stack
    }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders({
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
  }
}

/**
 * Handle OPTIONS request for CORS preflight
 */
function doOptions() {
  return ContentService.createTextOutput('')
    .setMimeType(ContentService.MimeType.TEXT)
    .setHeaders({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
}

/**
 * Handle GET request (for testing)
 */
function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({ 
    message: 'Business Impact Assessment Form API is running',
    method: 'Use POST to submit form data'
  }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Setup column headers in the sheet
 */
function setupHeaders(sheet) {
  const headers = [
    'Timestamp',
    'Business Registration Number',
    'Related Line Institutions',
    'Institution Registration Number',
    'Business Name',
    'Contact Person Name',
    'Contact Number',
    'Email Address',
    'Nature of Business',
    'Industry Scale',
    'Total Employment',
    'Business Address',
    'Latitude',
    'Longitude',
    'District',
    'DS Division',
    'GN Division',
    'Market Type',
    'Nature of Impact',
    'Type of Damages',
    'Estimated Impact/Figures',
    'Estimate Date to Restart',
    'Immediate Recovery Needs'
  ];
  
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format header row
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#667eea');
  headerRange.setFontColor('#ffffff');
  
  // Freeze header row
  sheet.setFrozenRows(1);
  
  // Auto-resize columns
  sheet.autoResizeColumns(1, headers.length);
}

