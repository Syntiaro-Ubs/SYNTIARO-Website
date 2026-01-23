const fs = require('fs');
const path = require('path');

function cleanTypeScript(content) {
  // Remove export type definitions (multi-line)
  content = content.replace(/export type [^=]+ = \{[\s\S]*?\};?\n/g, '');
  
  // Remove type definitions (multi-line)
  content = content.replace(/type [^=]+ = \{[\s\S]*?\};?\n/g, '');
  
  // Remove single-line type definitions
  content = content.replace(/type [^;]+;\n/g, '');
  
  // Remove generic type parameters from React.createContext
  content = content.replace(/React\.createContext<[^>]+>/g, 'React.createContext');
  
  // Remove type annotations from function parameters
  content = content.replace(/\}: [^)]+\)/g, '})');
  
  // Remove remaining type assertions
  content = content.replace(/ as [A-Za-z.<>[\]"']+/g, '');
  
  // Remove intersection types with VariantProps
  content = content.replace(/\}\s*&\s*\n\s*VariantProps<[^>]+>\s*\)/g, '})');
  
  // Remove intersection types with Pick and React.ComponentProps
  content = content.replace(/\}\s*&\s*\n\s*Pick<[^>]+>\s*&\s*\n\s*React\.ComponentProps<[^>]+>;/g, '}');
  content = content.replace(/\}\s*&\s*\n\s*Pick<[^>]+>\s*\)/g, '})');
  content = content.replace(/\}\s*&\s*\n\s*React\.ComponentProps<[^>]+>\s*\)/g, '})');
  
  // Remove CarouselProps intersection
  content = content.replace(/\}\s*&\s*CarouselProps\)/g, '})');
  
  // Remove any remaining } & patterns
  content = content.replace(/\}\s*&\s*\n\s*[^)]+\)/g, '})');
  
  return content;
}

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (file.endsWith('.jsx')) {
      let content = fs.readFileSync(filePath, 'utf8');
      const cleaned = cleanTypeScript(content);
      
      if (content !== cleaned) {
        fs.writeFileSync(filePath, cleaned, 'utf8');
        console.log(`Cleaned: ${filePath}`);
      }
    }
  });
}

processDirectory('./src');
console.log('TypeScript cleanup complete!');
