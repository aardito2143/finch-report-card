const fs = require('fs');
const path = require('path');
const glob = require('glob');

/**
 * Script to consolidate theme usage across the codebase
 * - Updates all imports from theme.ts to mui-theme.ts
 * - Updates theme context to use mui-theme
 */

// Get all TypeScript/TSX files in the src directory
const files = glob.sync('src/**/*.{tsx,ts}', { ignore: ['**/node_modules/**', '**/dist/**'] });

// Import patterns to replace
const importPatterns = [
  {
    from: /from ['"]\.\.\/theme\/theme['"]/g,
    to: 'from "../theme/mui-theme"'
  },
  {
    from: /from ['"]\.\.\/\.\.\/theme\/theme['"]/g,
    to: 'from "../../theme/mui-theme"'
  },
  {
    from: /from ['"]\.\.\/\.\.\/\.\.\/theme\/theme['"]/g,
    to: 'from "../../../theme/mui-theme"'
  },
  {
    from: /import .*? from ['"]\.\.\/\.\.\/\.\.\/\.\.\/theme\/theme['"]/g,
    to: (match) => match.replace('theme/theme', 'theme/mui-theme')
  }
];

// Count changes
let filesChanged = 0;
let replacementsCount = 0;

// Process each file
files.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;
  let fileHasChanges = false;
  
  // Replace imports
  importPatterns.forEach(pattern => {
    if (pattern.from.test(content)) {
      if (typeof pattern.to === 'function') {
        content = content.replace(pattern.from, pattern.to);
      } else {
        content = content.replace(pattern.from, pattern.to);
      }
      fileHasChanges = true;
      replacementsCount++;
    }
  });
  
  // Look for ThemeContext or ThemeProvider imports and update those
  if (filePath.includes('ThemeContext') || filePath.includes('ThemeProvider')) {
    // Replace createAppTheme import references
    if (/import .*?createAppTheme.*? from ['"]\.\.\/theme\/theme['"]/g.test(content)) {
      content = content.replace(/import (.*?)createAppTheme(.*?) from ['"]\.\.\/theme\/theme['"]/g, 
        'import $1createAppTheme$2 from "../theme/mui-theme"');
      fileHasChanges = true;
      replacementsCount++;
    }
    
    // Special case for ThemeProvider component
    if (filePath.includes('ThemeProvider')) {
      const themeImportPattern = /import .*?from ['"]\.\.\/theme\/theme\.types['"]/g;
      if (themeImportPattern.test(content)) {
        // This removes the separate theme.types import since it's already included in mui-theme
        content = content.replace(themeImportPattern, '// Theme types now imported from mui-theme');
        fileHasChanges = true;
        replacementsCount++;
      }
    }
  }

  // Only write to the file if there were changes
  if (fileHasChanges) {
    fs.writeFileSync(filePath, content);
    filesChanged++;
    console.log(`Updated imports in: ${filePath}`);
  }
});

// Update Table components to use modern fonts and styling
const tableComponentsFiles = glob.sync('src/components/**/Table*.{tsx,ts}');
tableComponentsFiles.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;
  
  // Look for table cell styles and font styles
  if (filePath.includes('Table.tsx') || filePath.includes('TableCell')) {
    // Replace any direct font styling with theme references
    if (content.includes('fontFamily') || content.includes('fontSize')) {
      content = content.replace(
        /fontFamily:.*?['"].*?['"]/g, 
        'fontFamily: theme.typography.fontFamily'
      );
      
      // Ensure we're using theme font sizes
      content = content.replace(
        /fontSize:.*?['"](\d+)px['"]/g, 
        'fontSize: "0.875rem"'
      );
      
      if (content !== originalContent) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated table styling in: ${filePath}`);
        filesChanged++;
      }
    }
  }
});

// Create a report
console.log('\n=== Theme Consolidation Report ===');
console.log(`Files examined: ${files.length}`);
console.log(`Files changed: ${filesChanged}`);
console.log(`Total replacements: ${replacementsCount}`);
console.log('');
console.log('Steps to complete consolidation:');
console.log('1. Review the changes and ensure the app works correctly');
console.log('2. Delete theme.ts file after confirming all imports are updated');
console.log('3. Ensure your ThemeProvider is correctly using mui-theme.ts');
console.log('==============================\n');