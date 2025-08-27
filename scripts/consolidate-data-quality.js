const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Define paths
const basePath = path.join(process.cwd(), 'src');
const targetDir = path.join(basePath, 'components', 'common', 'DataQuality');
const componentsDir = path.join(targetDir, 'components');
const utilsDir = path.join(targetDir, 'utils');

// Ensure directories exist
[targetDir, componentsDir, utilsDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
});

// Source components to consolidate
const sourceComponents = [
  {
    source: 'components/common/DataQualitySection/DataQualitySection.tsx',
    target: 'components/common/DataQuality/DataQualitySection.tsx',
    type: 'main'
  },
  {
    source: 'components/common/DataQualityMetrics/DataQualityMetrics.tsx',
    target: 'components/common/DataQuality/DataQualityMetrics.tsx',
    type: 'main'
  },
  {
    source: 'components/common/BaseDataQuality/QualityMeter.tsx',
    target: 'components/common/DataQuality/components/QualityMeter.tsx',
    type: 'component'
  },
  {
    source: 'components/common/BaseDataQuality/StatsDisplay.tsx',
    target: 'components/common/DataQuality/components/StatsDisplay.tsx',
    type: 'component'
  },
  {
    source: 'components/common/BaseDataQuality/FieldHighlightSection.tsx',
    target: 'components/common/DataQuality/components/FieldDisplay.tsx',
    type: 'component'
  }
];

// Copy files from source to target
sourceComponents.forEach(component => {
  const sourcePath = path.join(basePath, component.source);
  const targetPath = path.join(basePath, component.target);
  
  if (fs.existsSync(sourcePath)) {
    // Read the source file
    let content = fs.readFileSync(sourcePath, 'utf8');
    
    // Update imports to point to the new location
    content = updateImportPaths(content, component.type);
    
    // Write to the new location
    fs.writeFileSync(targetPath, content);
    console.log(`Copied and updated: ${component.source} -> ${component.target}`);
  } else {
    console.warn(`Source file not found: ${sourcePath}`);
  }
});

// Create utils.ts file for the components directory
const componentUtilsContent = `// Helper functions for the field display component
import React from 'react';
import { Box, Typography } from '@mui/material';
import { ColumnMetric } from '../../../../utils/dataQualityUtils';

/**
 * Renders a field highlight with a progress bar
 */
export const renderFieldHighlight = (field: ColumnMetric) => {
  const percentage = Math.round(field.completeness * 100);
  
  return (
    <Box 
      key={field.field || field.name} 
      sx={{ 
        mb: 1,
        p: 1
      }}
    >
      <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
        {field.displayName || field.label || field.field || field.name}
      </Typography>
      
      <Box sx={{ 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        mb: 0.5
      }}>
        <Typography variant="caption" color="text.secondary">
          {field.totalCount - field.missingCount} / {field.totalCount}
        </Typography>
        <Typography variant="caption" fontWeight="medium">
          {percentage}%
        </Typography>
      </Box>
      
      <Box sx={{ 
        height: 4, 
        bgcolor: 'rgba(0, 0, 0, 0.1)',
        borderRadius: 1,
        overflow: 'hidden'
      }}>
        <Box 
          sx={{ 
            height: '100%', 
            width: \`\${percentage}%\`, 
            bgcolor: percentage >= 80 ? 'secondary.main' : percentage >= 60 ? 'warning.main' : 'error.main',
            transition: 'width 0.5s ease-in-out'
          }} 
        />
      </Box>
    </Box>
  );
};
`;

fs.writeFileSync(path.join(componentsDir, 'utils.ts'), componentUtilsContent);
console.log('Created components/utils.ts');

// Create index.ts file with exports
const indexContent = `/**
 * DataQuality Component Library
 * 
 * A consolidated set of components for displaying data quality metrics.
 */

// Main components
export { default as DataQualitySection } from './DataQualitySection';
export { default as DataQualityMetrics } from './DataQualityMetrics';

// Sub-components
export { default as QualityMeter } from './components/QualityMeter';
export { default as StatsDisplay } from './components/StatsDisplay';
export { default as FieldDisplay } from './components/FieldDisplay';

// Utility functions
export * from './utils/qualityUtils';
`;

fs.writeFileSync(path.join(targetDir, 'index.ts'), indexContent);
console.log('Created index.ts with exports');

// Extract and consolidate utility functions
const utilsContent = `/**
 * Data Quality Utility Functions
 */
import { Theme } from '@mui/material';

// Get color based on quality level
export const getQualityColor = (level: string, theme: Theme): string => {
  switch (level) {
    case 'high':
      return theme.palette.secondary.main; // Green
    case 'medium':
      return theme.palette.warning.main;
    case 'low':
      return theme.palette.error.main;
    default:
      return theme.palette.secondary.main; // Default to green
  }
};

// Additional utility functions can be added here
`;

fs.writeFileSync(path.join(utilsDir, 'qualityUtils.ts'), utilsContent);
console.log('Created qualityUtils.ts');

// Function to update import paths in the component files
function updateImportPaths(content, componentType) {
  // Fix the theme/spacing import path - it should be relative to src directory
  content = content.replace(
    /from ["']\.\.\/\.\.\/\.\.\/theme\/spacing["']/g,
    'from "../../../theme/spacing"'
  );
  content = content.replace(
    /from ["']\.\.\/\.\.\/\.\.\/\.\.\/theme\/spacing["']/g,
    'from "../../../theme/spacing"'
  );
  
  // Fix utils/dataQualityUtils import paths
  content = content.replace(
    /from ["']\.\.\/\.\.\/\.\.\/utils\/dataQualityUtils["']/g,
    'from "../../../utils/dataQualityUtils"'
  );
  content = content.replace(
    /from ["']\.\.\/\.\.\/\.\.\/\.\.\/utils\/dataQualityUtils["']/g,
    'from "../../../../utils/dataQualityUtils"'
  );
  
  // Update relative imports to other data quality components
  if (componentType === 'main') {
    // For main components, update imports to sub-components
    content = content.replace(
      /from ["']\.\.\/BaseDataQuality.*?["']/g,
      'from "./components/QualityMeter"'
    );
    content = content.replace(
      /from ["']\.\.\/DataQualityMetrics.*?["']/g,
      'from "./DataQualityMetrics"'
    );
  } else {
    // For sub-components, update imports to main and other components
    content = content.replace(
      /from ["']\.\.\/\.\.\/DataQualityMetrics.*?["']/g,
      'from "../DataQualityMetrics"'
    );
  }
  
  // Update utility imports
  content = content.replace(
    /import \{ .*?getQualityColor.*? \} from ["'].*?["']/g,
    'import { getQualityColor } from "../utils/qualityUtils"'
  );
  
  // For component files, update to the correct local utils path
  if (componentType === 'component') {
    content = content.replace(
      /import \{ .*?getQualityColor.*? \} from ["'].*?["']/g,
      'import { getQualityColor } from "../../utils/qualityUtils"'
    );
    content = content.replace(
      /import \{ renderFieldHighlight \} from ["']\.\/utils["']/g, 
      'import { renderFieldHighlight } from "./utils"'
    );
    content = content.replace(
      /import \{ SPACING \} from ["'].*?["']/g,
      'import { SPACING } from "../../../../theme/spacing"'
    );
    content = content.replace(
      /import \{ getQualityLevel \} from ["'].*?["']/g,
      'import { getQualityLevel } from "../../../../utils/dataQualityUtils"'
    );
  }
  
  return content;
}

// Now create a script to update imports throughout the codebase
const allTsxFiles = glob.sync(path.join(basePath, '**/*.{tsx,ts}'), { 
  ignore: ['**/node_modules/**', '**/dist/**', '**/DataQuality/**'] 
});

let filesUpdated = 0;

allTsxFiles.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  
  // Update imports for BaseDataQuality
  content = content.replace(
    /import.*?from ["']\.\.\/\.\.\/common\/BaseDataQuality.*?["']/g,
    'import { QualityMeter, StatsDisplay, FieldDisplay } from "../../common/DataQuality"'
  );
  
  // Update imports for DataQualitySection
  content = content.replace(
    /import.*?DataQualitySection.*?from ["']\.\.\/\.\.\/common\/DataQualitySection.*?["']/g,
    'import { DataQualitySection } from "../../common/DataQuality"'
  );
  
  // Update imports for DataQualityMetrics
  content = content.replace(
    /import.*?DataQualityMetrics.*?from ["']\.\.\/\.\.\/common\/DataQualityMetrics.*?["']/g,
    'import { DataQualityMetrics } from "../../.common/DataQuality"'
  );
  
  // Handle more complex imports with destructuring
  content = content.replace(
    /import \{.*?DataQualitySection.*?\} from ["']\.\.\/\.\.\/common\/DataQualitySection.*?["']/g,
    'import { DataQualitySection } from "../../.common/DataQuality"'
  );
  
  // If content changed, write the file
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content);
    filesUpdated++;
    console.log(`Updated imports in: ${filePath}`);
  }
});

// Finally, fix the import paths in the target files
const targetFiles = glob.sync(path.join(targetDir, '**/*.{tsx,ts}'));
targetFiles.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Fix the main component imports
  if (filePath.includes('DataQualitySection.tsx')) {
    content = content.replace(
      /import DataQualityMetrics from ["']\.\/DataQualityMetrics["']/g,
      'import DataQualityMetrics from "./DataQualityMetrics"'
    );
    content = content.replace(
      /import \{ SPACING \} from ["'].*?["']/g,
      'import { SPACING } from "../../../theme/spacing"'
    );
  }
  
  // Fix component utils imports in components directory
  if (filePath.includes('components/')) {
    content = content.replace(
      /import \{ getQualityLevel \} from ["'].*?["']/g,
      'import { getQualityLevel } from "../../../../utils/dataQualityUtils"'
    );
    content = content.replace(
      /import \{ getQualityColor \} from ["'].*?["']/g,
      'import { getQualityColor } from "../../utils/qualityUtils"'
    );
    content = content.replace(
      /import \{ SPACING \} from ["'].*?["']/g,
      'import { SPACING } from "../../../../theme/spacing"'
    );
  }
  
  fs.writeFileSync(filePath, content);
});

console.log(`\nConsolidation complete: ${filesUpdated} files updated with new imports`);
console.log(`Target files fixed with correct import paths`);
console.log(`
Next steps:
1. Review the consolidated components in src/components/common/DataQuality/
2. Test the application to ensure everything works correctly
3. Once confirmed working, you can remove the old component directories:
   - src/components/common/BaseDataQuality/
   - src/components/common/DataQualitySection/
   - src/components/common/DataQualityMetrics/
`);