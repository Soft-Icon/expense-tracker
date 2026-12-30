import "./Header.css";
import logo from './assets/logo.png'
export function Header() {
  return (
    <header className="app-header">
      <img src={logo} className="logo-icon" />
      <h1>My Expenses</h1>
      <div className="currency-selector">
        <label htmlFor="currency">Currency</label>
        <select id="currency" className="currency-select">
          <option value="USD">Dollar (USD)</option>
          <option value="NGN">Naira (NGN)</option>
          <option value="GBP">Pound (GBP)</option>
        </select>
      </div>
    </header>
  );
}
