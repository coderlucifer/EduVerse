import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';
import logo from '../assets/logo.png';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <nav className="bg-white shadow px-6 py-4 flex items-center justify-between">
      
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <img src={logo} alt="EduVerse" className="h-16 w-16 object-contain" />
        <span className="text-xl font-bold text-purple-600">EduVerse</span>
      </Link>

      {/* Links */}
      <div className="flex gap-4 items-center">
        <Link to="/courses" className="text-gray-600 hover:text-purple-600">
          Courses
        </Link>

        {user ? (
          <>
            {/* Student links */}
            {user.role === 'student' && (
              <Link to="/dashboard" className="text-gray-600 hover:text-purple-600">
                My Courses
              </Link>
            )}

            {/* Instructor links */}
            {user.role === 'instructor' && (
              <>
                <Link to="/instructor" className="text-gray-600 hover:text-purple-600">
                  My Courses
                </Link>
                <Link
                  to="/create-course"
                  className="bg-purple-100 text-purple-700 px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-purple-200"
                >
                  + Add Course
                </Link>
              </>
            )}

            {/* Admin links */}
            {user.role === 'admin' && (
              <Link to="/admin" className="text-gray-600 hover:text-purple-600">
                Admin Panel
              </Link>
            )}

            {/* User info + Logout */}
            <span className="text-sm text-gray-500 capitalize">
              👤 {user.name} ({user.role})
            </span>
            <button
              onClick={() => dispatch(logout())}
              className="bg-red-500 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-gray-600 hover:text-purple-600">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-purple-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-purple-700"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;