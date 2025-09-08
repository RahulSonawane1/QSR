import { pool } from './db';
import type { RowDataPacket, ResultSetHeader } from 'mysql2';
import type { User, SignUpRequest } from '../types/api.types';
import bcrypt from 'bcryptjs';

export async function findUserByEmployeeId(employeeId: string): Promise<User | null> {
  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT * FROM users WHERE employeeId = ?',
      [employeeId]
    );
    return rows[0] as User || null;
  } catch (error) {
    console.error('Error finding user:', error);
    throw error;
  }
}

export async function createUser(userData: SignUpRequest): Promise<User> {
  try {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO users (fullName, employeeId, email, phoneNumber, password, role)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        userData.fullName,
        userData.employeeId,
        userData.email,
        userData.phoneNumber,
        hashedPassword,
        'user' // Default role
      ]
    );

    const newUser = {
      id: result.insertId,
      ...userData,
      role: 'user',
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    return newUser;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}
