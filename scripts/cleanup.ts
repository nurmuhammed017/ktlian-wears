#!/usr/bin/env tsx

import fs from 'fs';
import path from 'path';

/**
 * Cleanup script for the Ktlian Wears project
 * Removes temporary files and optimizes the codebase
 */

const ROOT_DIR = process.cwd();

// Files and directories to clean up
const CLEANUP_TARGETS = [
  // Temporary files
  '*.tmp',
  '*.log',
  '.DS_Store',
  'Thumbs.db',
  
  // Build artifacts (if any)
  '.next/cache',
  'node_modules/.cache',
  
  // IDE files
  '.vscode/settings.json',
  '.idea',
  
  // OS files
  '**/.DS_Store',
  '**/Thumbs.db',
];

// Directories to check for cleanup
const DIRECTORIES_TO_CHECK = [
  'src',
  'public',
  'scripts',
];

function log(message: string, type: 'info' | 'warn' | 'error' = 'info') {
  const timestamp = new Date().toISOString();
  const prefix = type === 'error' ? '❌' : type === 'warn' ? '⚠️' : '🧹';
  console.log(`${prefix} [${timestamp}] ${message}`);
}

function cleanupDirectory(dirPath: string): void {
  if (!fs.existsSync(dirPath)) {
    return;
  }

  const items = fs.readdirSync(dirPath);
  
  for (const item of items) {
    const fullPath = path.join(dirPath, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      // Recursively clean subdirectories
      cleanupDirectory(fullPath);
      
      // Remove empty directories
      try {
        const subItems = fs.readdirSync(fullPath);
        if (subItems.length === 0) {
          fs.rmdirSync(fullPath);
          log(`Removed empty directory: ${fullPath}`);
        }
      } catch (error) {
        // Directory not empty or other error, skip
      }
    } else {
      // Check if file should be cleaned up
      if (shouldCleanupFile(item)) {
        try {
          fs.unlinkSync(fullPath);
          log(`Removed file: ${fullPath}`);
        } catch (error) {
          log(`Failed to remove file: ${fullPath}`, 'warn');
        }
      }
    }
  }
}

function shouldCleanupFile(filename: string): boolean {
  const cleanupPatterns = [
    /\.tmp$/,
    /\.log$/,
    /^\.DS_Store$/,
    /^Thumbs\.db$/,
    /\.swp$/,
    /\.swo$/,
    /~$/,
  ];
  
  return cleanupPatterns.some(pattern => pattern.test(filename));
}

function checkForUnusedFiles(): void {
  log('Checking for potentially unused files...');
  
  // Check for test files in wrong locations
  const testFilesInAuth = fs.existsSync('src/lib/auth') 
    ? fs.readdirSync('src/lib/auth').filter(file => file.startsWith('test-'))
    : [];
  
  if (testFilesInAuth.length > 0) {
    log(`Found test files in auth directory: ${testFilesInAuth.join(', ')}`, 'warn');
  }
  
  // Check for duplicate account pages
  const accountPage = 'src/app/account/page.tsx';
  const profilePage = 'src/app/profile/page.tsx';
  
  if (fs.existsSync(accountPage) && fs.existsSync(profilePage)) {
    log('Found duplicate account/profile pages', 'warn');
  }
}

function generateCleanupReport(): void {
  log('Generating cleanup report...');
  
  const report = {
    timestamp: new Date().toISOString(),
    directoriesChecked: DIRECTORIES_TO_CHECK,
    cleanupTargets: CLEANUP_TARGETS,
    recommendations: [
      'Consider removing old account page if profile page is preferred',
      'Move test files to dedicated tests directory',
      'Review and remove any unused imports',
      'Check for duplicate type definitions',
      'Ensure all components have proper TypeScript types',
    ]
  };
  
  const reportPath = path.join(ROOT_DIR, 'cleanup-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  log(`Cleanup report saved to: ${reportPath}`);
}

function main(): void {
  log('Starting Ktlian Wears cleanup process...');
  
  // Clean up directories
  for (const dir of DIRECTORIES_TO_CHECK) {
    const dirPath = path.join(ROOT_DIR, dir);
    if (fs.existsSync(dirPath)) {
      log(`Cleaning directory: ${dir}`);
      cleanupDirectory(dirPath);
    }
  }
  
  // Check for potential issues
  checkForUnusedFiles();
  
  // Generate report
  generateCleanupReport();
  
  log('Cleanup process completed!');
  log('Recommendations:');
  log('- Run "npm run lint" to check for code quality issues');
  log('- Run "npm run build" to ensure everything compiles correctly');
  log('- Review the cleanup report for additional recommendations');
}

// Run cleanup
if (require.main === module) {
  main();
}

export { main as cleanup };
