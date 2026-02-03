import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-900 to-teal-900 border-b border-blue-800">
      <div className="px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-emerald-400 to-cyan-500 p-2 rounded-lg">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-wide">
            Velorizon
          </span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
