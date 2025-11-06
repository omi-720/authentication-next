const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const usersFile = path.join(__dirname, 'users.json');

// Initialize users file if it doesn't exist
function initializeUsersFile() {
  if (!fs.existsSync(usersFile)) {
    fs.writeFileSync(usersFile, JSON.stringify([], null, 2));
  }
}

async function createUser(email, password, role = 'user') {
  initializeUsersFile();
  
  // Check if user already exists
  const users = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
  const existingUser = users.find(user => user.email === email);
  
  if (existingUser) {
    throw new Error('User already exists');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const newUser = {
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    email,
    passwordHash,
    role,
    preferences: {},
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
  return newUser;
}

async function createDemoUsers() {
  try {
    // Create admin user
    await createUser("admin@example.com", "admin123", "admin");
    console.log("✅ Admin user created: admin@example.com / admin123");
    
    // Create regular user
    await createUser("user@example.com", "user123", "user");
    console.log("✅ Regular user created: user@example.com / user123");
    
    console.log("\n🎉 Demo users created successfully!");
    console.log("You can now test the application with these credentials.");
  } catch (error) {
    if (error.message === "User already exists") {
      console.log("ℹ️ Demo users already exist");
    } else {
      console.error("❌ Error creating demo users:", error);
    }
  }
}

createDemoUsers();
