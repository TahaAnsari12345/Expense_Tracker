import React, { useState } from 'react';

const emptyExpense = { expense_name: '', amount: '', expense_date: '', description: '' };

function ExpenseForm({ initialExpense = emptyExpense, onSubmit, submitLabel, onCancel }) {
  const [formData, setFormData] = useState({ ...emptyExpense, ...initialExpense });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.expense_name.trim()) newErrors.expense_name = 'Expense name is required.';
    if (formData.amount === '') newErrors.amount = 'Amount is required.';
    else if (Number(formData.amount) <= 0) newErrors.amount = 'Amount must be greater than 0.';
    if (!formData.expense_date) newErrors.expense_date = 'Expense date is required.';
    return newErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length) return setErrors(newErrors);

    try {
      setIsSubmitting(true);
      await onSubmit(formData);
    } catch (error) {
      setErrors({ form: error.response?.data?.message || 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit} noValidate>
      {errors.form && <p className="form-error">{errors.form}</p>}
      <label>
        Expense Name
        <input name="expense_name" value={formData.expense_name} onChange={handleChange} />
        {errors.expense_name && <small>{errors.expense_name}</small>}
      </label>
      <label>
        Amount
        <input name="amount" type="number" min="0.01" step="0.01" value={formData.amount} onChange={handleChange} />
        {errors.amount && <small>{errors.amount}</small>}
      </label>
      <label>
        Expense Date
        <input name="expense_date" type="date" value={formData.expense_date} onChange={handleChange} />
        {errors.expense_date && <small>{errors.expense_date}</small>}
      </label>
      <label>
        Description:
        <textarea name="description" value={formData.description || ''} onChange={handleChange} rows="4" />
      </label>
      <div className="form-actions">
        <button className="button primary" disabled={isSubmitting}>{isSubmitting ? 'Saving...' : submitLabel}</button>
      </div>
    </form>
  );
}

export default ExpenseForm;
