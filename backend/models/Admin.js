const db = require('../config/database');
const bcrypt = require('bcryptjs');

class Admin {
  static async findByEmail(email) {
    const [rows] = await db.query(
      'SELECT * FROM usuarios_administradores WHERE email = ? AND activo = 1',
      [email.trim().toLowerCase()]
    );
    return rows[0] || null;
  }

  static async verifyPassword(plainPassword, passwordHash) {
    return bcrypt.compare(plainPassword, passwordHash);
  }

  static async updateLastLogin(id) {
    await db.query(
      'UPDATE usuarios_administradores SET ultimo_acceso = NOW() WHERE id = ?',
      [id]
    );
  }

  static async getById(id) {
    const [rows] = await db.query(
      'SELECT id, nombre, email, rol, activo, ultimo_acceso FROM usuarios_administradores WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }
}

module.exports = Admin;
