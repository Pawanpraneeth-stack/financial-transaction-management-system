import { useState } from 'react';
import { useFinance } from '../context';

const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 2
}).format(Number(value || 0));

export default function Transactions() {
  const { accounts, transactions, createTransaction, loading } = useFinance();
  const [type, setType] = useState('DEPOSIT');
  const [sourceId, setSourceId] = useState('');
  const [targetId, setTargetId] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    const succeeded = await createTransaction({
      type,
      sourceAccountId: Number(sourceId),
      targetAccountId: type === 'TRANSFER' ? Number(targetId) : null,
      amount: Number(amount),
      description
    });
    if (succeeded) {
      setAmount('');
      setDescription('');
      setTargetId('');
    }
    setBusy(false);
  }

  return (
    <div className="page">
      <section className="page-intro">
        <span className="eyebrow">MONEY MOVEMENT</span>
        <h2>Transactions</h2>
        <p>Deposit money, withdraw funds or transfer between accounts.</p>
      </section>

      <section className="panel form-panel">
        <div className="panel-heading">
          <div><span className="eyebrow">NEW ACTIVITY</span><h3>Create transaction</h3></div>
          <span className="panel-icon">↗</span>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <label>Transaction type
            <select value={type} onChange={event => setType(event.target.value)}>
              <option value="DEPOSIT">Deposit</option>
              <option value="WITHDRAW">Withdrawal</option>
              <option value="TRANSFER">Transfer</option>
            </select>
          </label>
          <label>{type === 'DEPOSIT' ? 'Deposit into account' : 'From account'}
            <select required value={sourceId} onChange={event => setSourceId(event.target.value)}>
              <option value="">Select account</option>
              {accounts.map(account => <option key={account.id} value={account.id}>{account.accountNumber} — {account.holderName}</option>)}
            </select>
          </label>
          {type === 'TRANSFER' && (
            <label>To account
              <select required value={targetId} onChange={event => setTargetId(event.target.value)}>
                <option value="">Select destination account</option>
                {accounts.filter(account => String(account.id) !== sourceId).map(account => (
                  <option key={account.id} value={account.id}>{account.accountNumber} — {account.holderName}</option>
                ))}
              </select>
            </label>
          )}
          <label>Amount (INR)
            <input required min="0.01" step="0.01" type="number" value={amount}
              onChange={event => setAmount(event.target.value)} placeholder="Enter amount" />
          </label>
          <label>Description
            <input value={description} onChange={event => setDescription(event.target.value)} placeholder="Optional note" />
          </label>
          <button className="primary" disabled={busy || !accounts.length}>
            {busy ? 'Processing…' : `Submit ${type.toLowerCase()}`}
          </button>
          {!accounts.length && <p className="helper">Create an account before recording a transaction.</p>}
        </form>
      </section>

      <section className="panel table-panel">
        <div className="panel-heading">
          <div><span className="eyebrow">ACTIVITY</span><h3>Transaction history</h3></div>
          {loading && <span className="muted">Refreshing…</span>}
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Type</th><th>From account</th><th>To account</th><th>Amount</th><th>Description</th><th>Date</th></tr></thead>
            <tbody>
              {transactions.map(transaction => (
                <tr key={transaction.id}>
                  <td><span className={`pill ${String(transaction.type).toLowerCase()}`}>{transaction.type}</span></td>
                  <td>#{transaction.sourceAccountId}</td>
                  <td>{transaction.targetAccountId ? `#${transaction.targetAccountId}` : '—'}</td>
                  <td className="amount">{money(transaction.amount)}</td>
                  <td>{transaction.description || '—'}</td>
                  <td>{transaction.createdAt ? new Date(transaction.createdAt).toLocaleString() : '—'}</td>
                </tr>
              ))}
              {!transactions.length && <tr><td colSpan="6" className="empty">No transactions recorded yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
