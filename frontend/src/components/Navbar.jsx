import { Link } from 'react-router-dom';

export default function Navbar({ user }) {
  
  const handleLogout = async () => {
    try {
      await fetch('http://localhost:8000/api/users/logout', {
        method: 'POST',
        credentials: 'include'
      });
      // Reload to clear auth state
      window.location.reload();
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <header className="flex justify-between items-center py-8">
      <Link to="/" className="font-serif text-4xl font-semibold text-text-dark tracking-tight">
        MindFul
      </Link>
      
      <nav className="hidden md:flex gap-6 items-center">
        {user ? (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-secondary/30 px-4 py-2 rounded-full border border-secondary/50">
              <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </span>
              <span className="text-text-dark font-medium">{user.name}</span>
            </div>
            <button 
              onClick={handleLogout}
              className="text-text-light px-4 py-2 rounded-full font-medium transition-colors cursor-pointer hover:bg-secondary hover:text-text-dark inline-block"
            >
              Logout
            </button>
          </div>
        ) : (
          <>
            <Link 
              to="/login"
              className="text-text-dark px-4 py-2 rounded-full font-medium transition-colors cursor-pointer hover:bg-secondary inline-block"
            >
              Login
            </Link>
            <Link 
              to="/signup"
              className="bg-primary text-white px-6 py-2.5 rounded-full font-medium transition-all cursor-pointer shadow-[0_4px_14px_rgba(140,179,140,0.3)] hover:bg-primary-hover hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(140,179,140,0.4)] inline-block"
            >
              Sign up
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
