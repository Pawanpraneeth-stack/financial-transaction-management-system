import { useFinance } from '../context';

const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 2
}).format(Number(value || 0));

export default function Dashboard() {
  const { accounts, transactions, totalBalance, loading } = useFinance();

  return (
    <div className="page">
      <section className="welcome">
        <div>
          <span className="eyebrow">OVERVIEW</span>
          <h2>Welcome to your finance dashboard</h2>
          <p>Manage accounts, deposits, withdrawals and transfers in one place.</p>
        </div>
        <div className="welcome-mark">FT</div>
      </section>

      <section className="stats">
        <article className="stat-card">
          <span>Total balance</span><strong>{money(totalBalance)}</strong>
          <small>Across all accounts</small>
        </article>
        <article className="stat-card">
          <span>Total accounts</span><strong>{accounts.length}</strong>
          <small>Registered accounts</small>
        </article>
        <article className="stat-card">
          <span>Transactions</span><strong>{transactions.length}</strong>
          <small>Recorded activities</small>
        </article>
      </section>

      <section className="panel table-panel">
        <div className="panel-heading">
          <div><span className="eyebrow">YOUR CUSTOMERS</span><h3>Bank accounts</h3></div>
          {loading && <span className="muted">Refreshing…</span>}
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Account</th><th>Holder</th><th>Current balance</th></tr></thead>
            <tbody>
              {accounts.map(account => (
                <tr key={account.id}>
                  <td className="account-number">{account.accountNumber}</td>
                  <td>{account.holderName}</td>
                  <td className="amount">{money(account.balance)}</td>
                </tr>
              ))}
              {!accounts.length && <tr><td colSpan="3" className="empty">No accounts found yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel table-panel">
        <div className="panel-heading">
          <div><span className="eyebrow">ACTIVITY</span><h3>Recent transactions</h3></div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Type</th><th>From account</th><th>To account</th><th>Amount</th><th>Description</th><th>Date</th></tr></thead>
            <tbody>
              {transactions.slice(0, 8).map(transaction => (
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
