const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Get all TypeScript/TSX files in the src directory
const tsxFiles = glob.sync('src/**/*.{tsx,ts}');

// CSS import regex pattern
const cssImportPattern = /import\s+['"](.+\.css)['"]\s*;?/g;

// Process each file
tsxFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  
  // Check if file contains CSS imports
  if (cssImportPattern.test(content)) {
    console.log(`Processing ${file}...`);
    
    // Comment out CSS imports
    const updatedContent = content.replace(
      cssImportPattern, 
      '// Removed during MUI migration: import "$1";'
    );
    
    // Write the updated content back
    fs.writeFileSync(file, updatedContent);
    console.log(`Updated ${file}`);
  }
});

console.log('Migration complete. CSS imports have been commented out.');