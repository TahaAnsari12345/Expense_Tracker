import React from 'react';

function Dashboard({ onAddClick, onListClick, totalExpenses }) {
  return (
    <section className="dashboard">
      <h1>Welcome to Expense Tracker</h1>
      <div className="dashboard-actions">
        <button className="nav-link" onClick={onAddClick}>Add Expense</button>
        <button className="nav-link" onClick={onListClick}>Expense List</button>
      </div>
      <p className="intro">Track and manage your expenses effectively. Use the navigation links to add new expenses or view your expense history.</p>
    </section>
  );
}

export default Dashboard;
