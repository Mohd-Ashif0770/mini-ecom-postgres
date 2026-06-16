import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isLoggedIn, logout } = useAuth();
  return (
    <div className="bg-gray-700 text-white py-5 px-8 shadow-lg flex justify-between items-center">
      <h2 className="text-2xl font-bold">Mini Shop</h2>
      <div className="flex justify-between items-center gap-8 text-lg">
        <Link to="/">Home</Link>
        {isLoggedIn ? (
          <div className="flex justify-between gap-6">
            <Link to="/profile">Profile</Link>
            <button onClick={logout} className="cursor-pointer">
              Logout
            </button>
          </div>
        ) : (
          <div className="flex justify-between gap-6">
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
