import { useEffect, useMemo, useState } from 'react';

const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 2
}).format(Number(value || 0));

export default function App() {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [type, setType] = useState('DEPOSIT');
  const [sourceId, setSourceId] = useState('');
  const [targetId, setTargetId] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [newName, setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function api(path, options = {}) {
    const response = await fetch(path, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || 'Request failed');
    return data;
  }

  async function refresh() {
    try {
      const [a, t] = await Promise.all([api('/api/accounts'), api('/api/transactions')]);
      setAccounts(a);
      setTransactions(t);
      if (!sourceId && a.length) setSourceId(String(a[0].id));
    } catch (e) {
      setError(e.message + '. Check that the backend and database are running.');
    }
  }

  useEffect(() => { refresh(); }, []);

  const totalBalance = useMemo(
    () => accounts.reduce((sum, account) => sum + Number(account.balance), 0),
    [accounts]
  );

  async function submitTransaction(event) {
    event.preventDefault();
    setError(''); setMessage(''); setBusy(true);
    try {
      await api('/api/transactions', {
        method: 'POST',
        body: JSON.stringify({
          type, sourceAccountId: Number(sourceId),
          targetAccountId: type === 'TRANSFER' ? Number(targetId) : null,
          amount: Number(amount), description
        })
      });
      setMessage(`${type} completed successfully.`);
      setAmount(''); setDescription('');
      await refresh();
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }

  async function createAccount(event) {
    event.preventDefault();
    setError(''); setMessage('');
    try {
      await api('/api/accounts', {
        method: 'POST',
        body: JSON.stringify({ accountNumber: newNumber, holderName: newName })
      });
      setMessage('Account created successfully.');
      setNewName(''); setNewNumber('');
      await refresh();
    } catch (e) { setError(e.message); }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand"><div className="brand-icon">₹</div><div><h1>FinTrack</h1><p>Financial Transaction Management</p></div></div>
        <button className="outline" onClick={refresh}>↻ Refresh</button>
      </header>

      <section className="welcome">
        <div><span className="eyebrow">OVERVIEW</span><h2>Welcome to your finance dashboard</h2><p>Manage accounts, deposits, withdrawals and transfers in one place.</p></div>
        <div className="welcome-mark">FT</div>
      </section>

      {message && <div className="notice success">{message}</div>}
      {error && <div className="notice error">{error}</div>}

      <section className="stats">
        <article className="stat-card"><span>Total balance</span><strong>{money(totalBalance)}</strong><small>Across all accounts</small></article>
        <article className="stat-card"><span>Total accounts</span><strong>{accounts.length}</strong><small>Registered accounts</small></article>
        <article className="stat-card"><span>Transactions</span><strong>{transactions.length}</strong><small>Recorded activities</small></article>
      </section>

      <section className="content-grid">
        <article className="panel">
          <div className="panel-heading"><div><span className="eyebrow">MONEY MOVEMENT</span><h3>New transaction</h3></div><span className="panel-icon">↗</span></div>
          <form onSubmit={submitTransaction} className="form">
            <label>Transaction type
              <select value={type} onChange={e => setType(e.target.value)}>
                <option value="DEPOSIT">Deposit</option><option value="WITHDRAW">Withdraw</option><option value="TRANSFER">Transfer</option>
              </select>
            </label>
            <label>{type === 'DEPOSIT' ? 'Deposit into account' : 'From account'}
              <select required value={sourceId} onChange={e => setSourceId(e.target.value)}>
                <option value="">Select account</option>
                {accounts.map(a => <option key={a.id} value={a.id}>{a.accountNumber} — {a.holderName}</option>)}
              </select>
            </label>
            {type === 'TRANSFER' && <label>To account
              <select required value={targetId} onChange={e => setTargetId(e.target.value)}>
                <option value="">Select destination</option>
                {accounts.filter(a => String(a.id) !== sourceId).map(a => <option key={a.id} value={a.id}>{a.accountNumber} — {a.holderName}</option>)}
              </select>
            </label>}
            <label>Amount (INR)<input required min="0.01" step="0.01" type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Enter amount" /></label>
            <label>Description <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Optional note" /></label>
            <button className="primary" disabled={busy || !accounts.length}>{busy ? 'Processing...' : `Submit ${type.toLowerCase()}`}</button>
          </form>
        </article>

        <article className="panel">
          <div className="panel-heading"><div><span className="eyebrow">CUSTOMER</span><h3>Create account</h3></div><span className="panel-icon">＋</span></div>
          <form onSubmit={createAccount} className="form">
            <label>Account holder name<input required value={newName} onChange={e => setNewName(e.target.value)} placeholder="Enter full name" /></label>
            <label>Account number<input required minLength="4" maxLength="20" value={newNumber} onChange={e => setNewNumber(e.target.value)} placeholder="Example: ACC1003" /></label>
            <button className="secondary">Create account</button>
          </form>
          <div className="helper">New accounts start with a zero balance. Make a deposit to add funds.</div>
        </article>
      </section>

      <section className="panel table-panel">
        <div className="panel-heading"><div><span className="eyebrow">YOUR CUSTOMERS</span><h3>Bank accounts</h3></div></div>
        <div className="table-wrap"><table><thead><tr><th>Account</th><th>Holder</th><th>Current balance</th></tr></thead>
          <tbody>{accounts.map(a => <tr key={a.id}><td className="account-number">{a.accountNumber}</td><td>{a.holderName}</td><td className="amount">{money(a.balance)}</td></tr>)}
          {!accounts.length && <tr><td colSpan="3" className="empty">No accounts found.</td></tr>}</tbody></table></div>
      </section>

      <section className="panel table-panel">
        <div className="panel-heading"><div><span className="eyebrow">ACTIVITY</span><h3>Recent transactions</h3></div></div>
        <div className="table-wrap"><table><thead><tr><th>Type</th><th>From account</th><th>To account</th><th>Amount</th><th>Description</th><th>Date</th></tr></thead>
          <tbody>{transactions.map(t => <tr key={t.id}><td><span className={`pill ${t.type.toLowerCase()}`}>{t.type}</span></td><td>#{t.sourceAccountId}</td><td>{t.targetAccountId ? `#${t.targetAccountId}` : '—'}</td><td className="amount">{money(t.amount)}</td><td>{t.description || '—'}</td><td>{new Date(t.createdAt).toLocaleString()}</td></tr>)}
          {!transactions.length && <tr><td colSpan="6" className="empty">No transactions recorded yet.</td></tr>}</tbody></table></div>
      </section>
      <footer>FinTrack · Educational demo project · Not for real banking use</footer>
    </main>
  );
}
