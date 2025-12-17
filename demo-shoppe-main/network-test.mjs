import dotenv from 'dotenv';
import https from 'https';

dotenv.config();

console.log('Testing network connectivity to Supabase...');

const supabaseUrl = process.env.VITE_SUPABASE_URL;

if (!supabaseUrl) {
  console.error('Missing Supabase URL');
  process.exit(1);
}

// Extract hostname from URL
const url = new URL(supabaseUrl);
const hostname = url.hostname;
const port = url.port || (url.protocol === 'https:' ? 443 : 80);

console.log(`Testing connection to ${hostname}:${port}...`);

// Simple HTTPS request test
const options = {
  hostname: hostname,
  port: port,
  path: '/rest/v1/',
  method: 'GET',
  timeout: 5000
};

const req = https.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  console.log(`Headers: ${JSON.stringify(res.headers, null, 2)}`);
  
  res.on('data', (chunk) => {
    console.log('Received data chunk');
  });
  
  res.on('end', () => {
    console.log('Connection test completed successfully');
  });
});

req.on('error', (e) => {
  console.error('Network error:', e.message);
});

req.on('timeout', () => {
  console.error('Request timed out');
  req.destroy();
});

req.end();