import React from 'react';

function ExpenseList({ expenses, isLoading, error, onEdit, onDelete, onAddClick }) {
  if (isLoading) return <p className="status">Loading expenses...</p>;

  return (
    <section className="page-card list-card">
      <div className="list-heading">
        <div><h1>Expense List</h1><p>Review and manage your recorded expenses.</p></div>
        <button className="button primary" onClick={onAddClick}>Add Expense</button>
      </div>
      {error && <p className="form-error">{error}</p>}
      {!error && expenses.length === 0 ? (
        <div className="empty-state"><p>No expenses yet.</p><button className="text-button" onClick={onAddClick}>Add your first expense</button></div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Expense Name</th><th>Amount</th><th>Expense Date</th><th>Description</th><th>Actions</th></tr></thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.expense_name}</td>
                  <td className="amount">₹{Number(expense.amount).toFixed(2)}</td>
                  <td>{new Date(expense.expense_date).toLocaleDateString('en-GB')}</td>
                  <td>{expense.description || '—'}</td>
                  <td className="actions"><button className="text-button" onClick={() => onEdit(expense)}>Edit</button><button className="text-button delete" onClick={() => onDelete(expense.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ExpenseList;
