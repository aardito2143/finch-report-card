const fs = require('fs');
const path = require('path');
const glob = require('glob');

const basePath = path.join(process.cwd(), 'src');
const dataQualityDir = path.join(basePath, 'components', 'common', 'DataQuality');

// Fix all files in the DataQuality directory
const allFiles = glob.sync(path.join(dataQualityDir, '**/*.{tsx,ts}'));

allFiles.forEach(filePath => {
  console.log(`Fixing imports in ${filePath}`);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Fix common import issues
  content = content
    // Fix theme/spacing import
    .replace(/from ["']\.\.\/\.\.\/\.\.\/\.\.\/theme\/spacing["']/g, 'from "../../../theme/spacing"')
    
    // Fix dataQualityUtils import in components folder
    .replace(/from ["']\.\.\/\.\.\/\.\.\/\.\.\/utils\/dataQualityUtils["']/g, 'from "../../../../utils/dataQualityUtils"')
    
    // Fix qualityUtils import for component files
    .replace(/from ["']\.\.\/\.\.\/utils\/qualityUtils["']/g, 'from "../utils/qualityUtils"')
    .replace(/from ["']\.\.\/utils\/qualityUtils["']/g, 'from "../utils/qualityUtils"');
  
  fs.writeFileSync(filePath, content);
});

console.log('Import paths fixed!');