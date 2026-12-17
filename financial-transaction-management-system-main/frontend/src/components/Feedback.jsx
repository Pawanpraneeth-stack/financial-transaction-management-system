import { useFinance } from '../context';

export default function Feedback() {
  const { message, error } = useFinance();
  return (
    <>
      {message && <div className="notice success" role="status">{message}</div>}
      {error && <div className="notice error" role="alert">{error}</div>}
    </>
  );
}
