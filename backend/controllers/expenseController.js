const pool = require('../db');

const validateExpense = ({ expense_name, amount, expense_date }) => {
  if (!expense_name || !expense_name.trim()) return 'Expense name is required.';
  if (amount === undefined || amount === null || amount === '') return 'Amount is required.';
  if (Number(amount) <= 0) return 'Amount must be greater than 0.';
  if (!expense_date) return 'Expense date is required.';
  return null;
};


const getExpenses = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, expense_name, amount, expense_date, description, created_at
       FROM expenses
       WHERE user_id = $1
       ORDER BY expense_date DESC, id DESC`,
      [req.user.id]
    );
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error getting expenses:', error);
    res.status(500).json({ message: 'Unable to get expenses.' });
  }
};

const createExpense = async (req, res) => {
  const validationMessage = validateExpense(req.body);
  if (validationMessage) return res.status(400).json({ message: validationMessage });

  const { expense_name, amount, expense_date, description } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO expenses (user_id, expense_name, amount, expense_date, description)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, expense_name, amount, expense_date, description, created_at`,
      [req.user.id, expense_name.trim(), amount, expense_date, description?.trim() || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating expense:', error);
    if (error.code === '23503') {
      return res.status(400).json({
        message: 'Cannot add expense because this user no longer exists.',
      });
    }
    res.status(500).json({ message: 'Unable to add expense.' });
  }
};


const updateExpense = async (req, res) => {
  const validationMessage = validateExpense(req.body);
  if (validationMessage) return res.status(400).json({ message: validationMessage });

  const { expense_name, amount, expense_date, description } = req.body;
  try {
    const result = await pool.query(
      `UPDATE expenses
       SET expense_name = $1, amount = $2, expense_date = $3, description = $4
       WHERE id = $5 AND user_id = $6
       RETURNING id, expense_name, amount, expense_date, description, created_at`,
      [expense_name.trim(), amount, expense_date, description?.trim() || null, req.params.id, req.user.id]
    );
    if (result.rowCount === 0) return res.status(404).json({ message: 'Expense not found.' });
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error updating expense:', error);
    res.status(500).json({ message: 'Unable to update expense.' });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM expenses WHERE id = $1 AND user_id = $2 RETURNING id',
      [req.params.id, req.user.id]
    );
    if (result.rowCount === 0) return res.status(404).json({ message: 'Expense not found.' });
    res.status(200).json({ message: 'Expense deleted successfully.' });
  } catch (error) {
    console.error('Error deleting expense:', error);
    res.status(500).json({ message: 'Unable to delete expense.' });
  }
};

module.exports = { getExpenses, createExpense, updateExpense, deleteExpense };
