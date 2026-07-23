import React, { useEffect, useState } from 'react';
import Dashboard from './components/Dashboard';
import AddExpense from './components/AddExpense';
import EditExpense from './components/EditExpense';
import ExpenseList from './components/ExpenseList';
import AuthForm from './components/AuthForm';
import { addExpense, deleteExpense, getExpenses, loginUser, registerUser, updateExpense } from './services/api';
import './styles.css';

function App() {
  const [page, setPage] = useState(localStorage.getItem('expense_tracker_token') ? 'dashboard' : 'login');
  const [expenses, setExpenses] = useState([]);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchExpenses = async () => {
    try { setIsLoading(true); setError(''); const response = await getExpenses(); setExpenses(response.data); }
    catch (requestError) {
      setError('Could not load expenses. Please log in again.');
      if (requestError.response?.status === 401) handleLogout();
    } finally { setIsLoading(false); }
  };

  useEffect(() => { if (localStorage.getItem('expense_tracker_token')) fetchExpenses(); }, []);

  const completeAuth = async (request, formData) => {
    const response = await request(formData);
    localStorage.setItem('expense_tracker_token', response.data.token);
    setPage('dashboard');
    await fetchExpenses();
  };
  const handleLogout = () => { localStorage.removeItem('expense_tracker_token'); setExpenses([]); setPage('login'); };
  const handleAdd = async (expense) => { await addExpense(expense); await fetchExpenses(); setPage('list'); };
  const handleUpdate = async (expense) => { await updateExpense(selectedExpense.id, expense); await fetchExpenses(); setSelectedExpense(null); setPage('list'); };
  const handleDelete = async (id) => { if (!window.confirm('Delete this expense?')) return; await deleteExpense(id); await fetchExpenses(); };
  const startEdit = (expense) => { setSelectedExpense({ ...expense, expense_date: expense.expense_date.slice(0, 10) }); setPage('edit'); };
  const isAuthenticated = Boolean(localStorage.getItem('expense_tracker_token'));

  return (
    <div className="app-shell">
      {isAuthenticated && <header className="app-header"><button className="dashboard-button" onClick={() => setPage('dashboard')}>Dashboard</button><button className="logout-button" onClick={handleLogout}>Logout</button></header>}
      <main>
        {page === 'login' && <AuthForm type="login" onSubmit={(data) => completeAuth(loginUser, data)} onSwitch={() => setPage('register')} />}
        {page === 'register' && <AuthForm type="register" onSubmit={(data) => completeAuth(registerUser, data)} onSwitch={() => setPage('login')} />}
        {page === 'dashboard' && <Dashboard totalExpenses={expenses.length} onAddClick={() => setPage('add')} onListClick={() => setPage('list')} />}
        {page === 'add' && <AddExpense onAdd={handleAdd} onCancel={() => setPage('dashboard')} />}
        {page === 'edit' && selectedExpense && <EditExpense expense={selectedExpense} onUpdate={handleUpdate} onCancel={() => setPage('list')} />}
        {page === 'list' && <ExpenseList expenses={expenses} isLoading={isLoading} error={error} onAddClick={() => setPage('add')} onEdit={startEdit} onDelete={handleDelete} />}
      </main>
    </div>
  );
}

export default App;
