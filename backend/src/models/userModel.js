const { getDb } = require('../config/db');

class UserModel {
  async findAll({ search = '', sortBy = 'id', order = 'asc', limit = 10, offset = 0 }) {
    const db = getDb();
    const queryParams = [];
    
    let query = `SELECT * FROM users`;
    const searchFilter = search ? ` WHERE name LIKE ? OR email LIKE ?` : '';
    
    if (search) {
      queryParams.push(`%${search}%`, `%${search}%`);
    }

    // Ensure safe values for sorting
    const validSortFields = ['id', 'name', 'email', 'created_at'];
    const safeSortBy = validSortFields.includes(sortBy) ? sortBy : 'id';
    const safeOrder = order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

    query += searchFilter;
    query += ` ORDER BY ${safeSortBy} ${safeOrder}`;
    query += ` LIMIT ? OFFSET ?`;
    
    queryParams.push(limit, offset);

    return db.all(query, queryParams);
  }

  async count({ search = '' }) {
    const db = getDb();
    let query = `SELECT COUNT(*) as total FROM users`;
    const queryParams = [];

    if (search) {
      query += ` WHERE name LIKE ? OR email LIKE ?`;
      queryParams.push(`%${search}%`, `%${search}%`);
    }

    const row = await db.get(query, queryParams);
    return row.total;
  }

  async findById(id) {
    const db = getDb();
    return db.get(`SELECT * FROM users WHERE id = ?`, [id]);
  }

  async findByEmail(email) {
    const db = getDb();
    return db.get(`SELECT * FROM users WHERE email = ?`, [email]);
  }

  async create({ name, email }) {
    const db = getDb();
    const result = await db.run(`INSERT INTO users (name, email) VALUES (?, ?)`, [name, email]);
    return this.findById(result.lastID);
  }

  async update(id, { name, email }) {
    const db = getDb();
    // Dynamically build the update query
    const fields = [];
    const values = [];

    if (name) {
      fields.push(`name = ?`);
      values.push(name);
    }
    if (email) {
      fields.push(`email = ?`);
      values.push(email);
    }

    if (fields.length === 0) return null;

    values.push(id);
    await db.run(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return this.findById(id);
  }

  async delete(id) {
    const db = getDb();
    const result = await db.run(`DELETE FROM users WHERE id = ?`, [id]);
    return result.changes > 0;
  }
}

module.exports = new UserModel();
