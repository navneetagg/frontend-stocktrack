import { Link, useLocation } from 'react-router-dom';

const Header = ({ totalValuation }) => {
  const location = useLocation();
  
  const formattedValue = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(totalValuation || 0);

  return (
    <header className="flex flex-col md:flex-row md:justify-between md:items-end border-b border-slate-800 pb-5 mb-8 gap-4">
      <div>
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
          StockTrack
        </h1>
        <p className="text-slate-400 text-sm mt-1">Wholesale Inventory & Real-Time Valuation</p>
        
        <div className="flex gap-4 mt-4">
          <Link to="/" className={`text-sm font-medium transition-colors ${location.pathname === '/' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-1' : 'text-slate-400 hover:text-slate-200'}`}>
            Dashboard
          </Link>
          <Link to="/history" className={`text-sm font-medium transition-colors ${location.pathname === '/history' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-1' : 'text-slate-400 hover:text-slate-200'}`}>
            Ledger History
          </Link>
        </div>
      </div>
      
      <div className="flex flex-col items-end">
        <p className="text-xs font-semibold uppercase text-slate-500 mb-1">Total Portfolio Value</p>
        <div className="bg-slate-900 border border-slate-700 px-5 py-2 rounded-lg">
          <span className="text-2xl font-bold text-emerald-400">{formattedValue}</span>
          <span className="text-slate-400 text-xs ml-2 animate-pulse">● Live</span>
        </div>
      </div>
    </header>
  );
};

export default Header;