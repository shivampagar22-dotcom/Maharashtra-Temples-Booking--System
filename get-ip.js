const os = require('os');

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  const addresses = [];

  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Skip internal (loopback) and non-IPv4 addresses
      if (iface.family === 'IPv4' && !iface.internal) {
        addresses.push({
          interface: name,
          address: iface.address
        });
      }
    }
  }

  return addresses;
}

const ips = getLocalIP();
console.log('\n🌐 Your Network IP Addresses:');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
if (ips.length === 0) {
  console.log('No network interfaces found');
} else {
  ips.forEach(ip => {
    console.log(`📡 ${ip.interface}: http://${ip.address}:3000`);
  });
}
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('\nShare one of these URLs with others on your network!');
console.log('Make sure Windows Firewall allows Node.js connections.\n');

