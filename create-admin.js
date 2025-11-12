const bcrypt = require('bcryptjs');
const fs = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

async function createAdmin() {
  const adminEmail = 'admin@temples.com';
  const adminPassword = 'admin123';
  const adminName = 'Admin User';

  try {
    // Ensure data directory exists
    await fs.mkdir(DATA_DIR, { recursive: true });

    // Read existing users
    let users = [];
    try {
      const data = await fs.readFile(USERS_FILE, 'utf8');
      users = JSON.parse(data || '[]');
    } catch (e) {
      // File doesn't exist, start with empty array
      users = [];
    }

    // Check if admin already exists
    const existing = users.find(u => u.email.toLowerCase() === adminEmail.toLowerCase());
    if (existing) {
      console.log('Admin user already exists!');
      console.log('Email:', adminEmail);
      console.log('Password:', adminPassword);
      return;
    }

    // Create admin user
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    const adminUser = {
      id: Date.now().toString(),
      name: adminName,
      email: adminEmail,
      passwordHash: passwordHash,
      createdAt: new Date().toISOString()
    };

    users.push(adminUser);
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');

    console.log('✅ Admin user created successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Email:    ' + adminEmail);
    console.log('Password: ' + adminPassword);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\nYou can now login with these credentials.');
    console.log('Note: In development mode, any user can access admin panel.');
  } catch (error) {
    console.error('Error creating admin user:', error);
  }
}

createAdmin();

