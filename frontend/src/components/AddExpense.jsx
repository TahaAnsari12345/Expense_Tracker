import React from 'react';
import ExpenseForm from './ExpenseForm';

function AddExpense({ onAdd, onCancel }) {
  return (
    <section className="page-card">
      <h1>Add New Expense</h1>
      <ExpenseForm onSubmit={onAdd} submitLabel="Add Expense" onCancel={onCancel} />
    </section>
  );
}

export default AddExpense;
