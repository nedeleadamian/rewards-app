import { useState, useEffect } from 'react';
import './App.css';
import { getUserBalance, addPoints, deductPoints } from './api';
import type { User } from './types';
import OffersList from './components/OffersList';

function App() {
  const [userId, setUserId] = useState<string>('user-1');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [amount, setAmount] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const loadUser = async () => {
    setLoading(true);
    // setError(null); // optional: don't clear immediately to allow animation or let timeout handle it? 
    // Requirement says "Clear error state after 3 seconds". 
    // Usually on new action we clear error too.
    setError(null);
    try {
      const user = await getUserBalance(userId);
      setCurrentUser(user);
    } catch (err: any) {
      console.error(err);
      setError('Failed to load user balance');
      setCurrentUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, [userId]);

  const handleAddPoints = async () => {
    if (!amount) return;
    setLoading(true);
    setError(null);
    try {
      await addPoints(userId, Number(amount));
      setAmount('');
      await loadUser();
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to add points');
    } finally {
      setLoading(false);
    }
  };

  const handleDeductPoints = async () => {
    if (!amount) return;
    setLoading(true);
    setError(null);
    try {
      await deductPoints(userId, Number(amount));
      setAmount('');
      await loadUser();
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to deduct points');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {error && <div className="error-alert">{error}</div>}

      <h1>Rewards Dashboard</h1>

      <div className="card">
        <label htmlFor="userId">User ID:</label>
        <input
          id="userId"
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
      </div>

      <div className="card balance-card">
        {loading && <div className="loading">Loading...</div>}

        {!loading && currentUser ? (
          <h2>Balance: {currentUser.balance}</h2>
        ) : (!loading && <div>User not found or error</div>)}
      </div>

      <div className="card actions">
        <h3>Transactions</h3>
        <div className="input-group">
          <label htmlFor="amount">Amount:</label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
          />
        </div>
        <div className="button-group">
          <button className="btn btn-add" onClick={handleAddPoints} disabled={loading}>
            Add Points
          </button>
          <button className="btn btn-deduct" onClick={handleDeductPoints} disabled={loading}>
            Deduct Points
          </button>
        </div>
      </div>

      <OffersList />
    </div>
  );
}

export default App;
