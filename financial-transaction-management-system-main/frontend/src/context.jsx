import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const FinanceContext = createContext(null);

export function FinanceProvider({ children }) {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const api = useCallback(async (path, options = {}) => {
    const response = await fetch(path, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
    return data;
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [accountData, transactionData] = await Promise.all([
        api('/api/accounts'),
        api('/api/transactions')
      ]);
      setAccounts(accountData);
      setTransactions(transactionData);
      setError('');
    } catch (err) {
      setError(`${err.message}. Check that the backend and database are running.`);
    } finally {
      setLoading(false);
    }
  }, [api]);

  useEffect(() => { refresh(); }, [refresh]);

  const totalBalance = useMemo(
    () => accounts.reduce((sum, account) => sum + Number(account.balance || 0), 0),
    [accounts]
  );

  const createAccount = async ({ holderName, accountNumber }) => {
    setMessage('');
    setError('');
    try {
      await api('/api/accounts', {
        method: 'POST',
        body: JSON.stringify({ holderName, accountNumber })
      });
      setMessage('Account created successfully.');
      await refresh();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const createTransaction = async payload => {
    setMessage('');
    setError('');
    try {
      await api('/api/transactions', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      setMessage(`${payload.type} completed successfully.`);
      await refresh();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const value = {
    accounts, transactions, totalBalance, message, error, loading,
    refresh, createAccount, createTransaction, clearMessage: () => setMessage('')
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used inside FinanceProvider');
  return context;
}
