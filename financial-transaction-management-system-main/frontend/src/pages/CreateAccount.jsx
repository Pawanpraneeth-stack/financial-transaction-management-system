import { useState } from 'react';
import { useFinance } from '../context';

const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 2
}).format(Number(value || 0));

export default function CreateAccount() {
  const { accounts, createAccount, loading } = useFinance();
  const [holderName, setHolderName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    const succeeded = await createAccount({ holderName: holderName.trim(), accountNumber: accountNumber.trim() });
    if (succeeded) {
      setHolderName('');
      setAccountNumber('');
    }
    setBusy(false);
  }

  return (
    <div className="page">
      <section className="page-intro">
        <span className="eyebrow">CUSTOMER</span>
        <h2>Create account</h2>
        <p>Register a new customer bank account.</p>
      </section>

      <section className="panel form-panel">
        <div className="panel-heading">
          <div><span className="eyebrow">NEW CUSTOMER</span><h3>Account details</h3></div>
          <span className="panel-icon">＋</span>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <label>Account holder name
            <input required value={holderName} onChange={event => setHolderName(event.target.value)} placeholder="Enter full name" />
          </label>
          <label>Account number
            <input required minLength="4" maxLength="20" value={accountNumber}
              onChange={event => setAccountNumber(event.target.value)} placeholder="Example: ACC1003" />
          </label>
          <button className="secondary" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
        </form>
        <div className="helper">New accounts start with a zero balance. Make a deposit to add funds.</div>
      </section>

      <section className="panel table-panel">
        <div className="panel-heading">
          <div><span className="eyebrow">YOUR CUSTOMERS</span><h3>Registered accounts</h3></div>
          {loading && <span className="muted">Refreshing…</span>}
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Account number</th><th>Account holder</th><th>Balance</th></tr></thead>
            <tbody>
              {accounts.map(account => (
                <tr key={account.id}>
                  <td className="account-number">{account.accountNumber}</td>
                  <td>{account.holderName}</td>
                  <td className="amount">{money(account.balance)}</td>
                </tr>
              ))}
              {!accounts.length && <tr><td colSpan="3" className="empty">No accounts found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
