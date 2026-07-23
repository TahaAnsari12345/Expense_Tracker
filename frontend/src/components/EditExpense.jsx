import React from 'react';
import ExpenseForm from './ExpenseForm';

function EditExpense({ expense, onUpdate, onCancel }) {
  return (
    <section className="page-card">
      <h1>Update Expense</h1>
      <ExpenseForm initialExpense={expense} onSubmit={onUpdate} submitLabel="Update Expense" onCancel={onCancel} />
    </section>
  );
}

export default EditExpense;
