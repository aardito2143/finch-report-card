/**
 * Converts snake_case or camelCase string to Title Case
 * e.g. "first_name" -> "First Name", "isActive" -> "Is Active"
 */
export const formatFieldName = (fieldName: string): string => {
  // Handle snake_case and camelCase
  const words = fieldName
    .replace(/_/g, ' ')                           // Replace underscores with spaces
    .replace(/([a-z])([A-Z])/g, '$1 $2')          // Insert spaces between camelCase words
    .toLowerCase()
    .split(' ');
  
  // Capitalize each word
  return words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

/**
 * Formats a field name for display by converting snake_case to Title Case
 * and applying specialized formatting for specific fields
 */
export const getDisplayNameForField = (fieldName: string): string => {
  // Handle special cases
  const specialCaseMap: {[key: string]: string} = {
    'id': 'ID',
    'full_name': 'Full Name',
    'first_name': 'First Name',
    'last_name': 'Last Name',
    'middle_name': 'Middle Name',
    'preferred_name': 'Preferred Name',
    'dob': 'Date of Birth',
    'ssn': 'SSN',
    'is_active': 'Is Active',
    'work_email': 'Work Email',
    'personal_email': 'Personal Email'
  };

  if (specialCaseMap[fieldName]) {
    return specialCaseMap[fieldName];
  }

  // Convert snake_case to Title Case
  return fieldName
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};