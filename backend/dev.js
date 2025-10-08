const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

let childProcess;

// Create a log file
const logFile = fs.createWriteStream('dev.log', { flags: 'a' });

function log(message) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${message}\n`;
  console.log(logMessage);
  logFile.write(logMessage);
}

function startServer() {
  // Kill the existing process if it exists
  if (childProcess) {
    log('Killing existing server process...');
    childProcess.kill();
  }

  // Start the server
  log('Starting server...');
  childProcess = spawn('node', ['index.js'], { stdio: 'inherit' });
  
  childProcess.on('close', (code) => {
    log(`Server process exited with code ${code}`);
  });
}

// Watch for changes in the current directory
fs.watch('.', { recursive: true }, (eventType, filename) => {
  // Only restart for .js and json files (but not the log file itself)
  if (filename && (filename.endsWith('.js') || filename.endsWith('.json')) && filename !== 'dev.log') {
    log(`File ${filename} changed, restarting server...`);
    startServer();
  }
});

// Start the server initially
log('Development server watcher started');
startServer();