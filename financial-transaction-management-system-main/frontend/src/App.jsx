import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Feedback from './components/Feedback';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import CreateAccount from './pages/CreateAccount';
import { FinanceProvider } from './context';

export default function App() {
  return (
    <FinanceProvider>
      <BrowserRouter>
        <main className="shell">
          <Navbar />
          <Feedback />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/create-account" element={<CreateAccount />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <footer>FinTrack · Educational demo project · Not for real banking use</footer>
        </main>
      </BrowserRouter>
    </FinanceProvider>
  );
}
