import fs from 'fs';
import path from 'path';
import { hashPassword } from './auth';

interface User {
  id: string;
  email: string;
  passwordHash: string;
  role: 'admin' | 'user';
  preferences?: Record<string, any>;
  createdAt: string;
}

const usersFile = path.join(process.cwd(), 'users.json');

// Initialize users file if it doesn't exist
function initializeUsersFile() {
  if (!fs.existsSync(usersFile)) {
    fs.writeFileSync(usersFile, JSON.stringify([], null, 2));
  }
}

export async function getUserByEmail(email: string): Promise<User | null> {
  initializeUsersFile();
  try {
    const users: User[] = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
    return users.find(user => user.email === email) || null;
  } catch (error) {
    console.error('Error reading users file:', error);
    return null;
  }
}

export async function getUserById(id: string): Promise<User | null> {
  initializeUsersFile();
  try {
    const users: User[] = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
    return users.find(user => user.id === id) || null;
  } catch (error) {
    console.error('Error reading users file:', error);
    return null;
  }
}

export async function createUser(email: string, password: string, role: 'admin' | 'user' = 'user'): Promise<User> {
  initializeUsersFile();
  
  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    throw new Error('User already exists');
  }

  const passwordHash = await hashPassword(password);
  const newUser: User = {
    id: Date.now().toString(),
    email,
    passwordHash,
    role,
    preferences: {},
    createdAt: new Date().toISOString()
  };

  try {
    const users: User[] = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
    users.push(newUser);
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
    return newUser;
  } catch (error) {
    console.error('Error writing to users file:', error);
    throw new Error('Failed to create user');
  }
}

export async function updateUserPreferences(id: string, preferences: Record<string, any>): Promise<User | null> {
  initializeUsersFile();
  try {
    const users: User[] = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
    const userIndex = users.findIndex(user => user.id === id);
    
    if (userIndex === -1) return null;
    
    users[userIndex].preferences = { ...users[userIndex].preferences, ...preferences };
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
    return users[userIndex];
  } catch (error) {
    console.error('Error updating user preferences:', error);
    return null;
  }
}
