import { Link } from 'react-router-dom';
import Logo from '../assets/logo1.gif';
const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white flex flex-col items-center justify-center text-center px-4">
      <div className="flex flex-col items-center">
        <img 
          src={Logo} 
          alt="EduVerse" 
          className="h-60 w-60 mb-2 object-contain" 
        />
        <h1 className="text-3xl font-bold">
          EduVerse
        </h1>
      </div>
      <h1 className="text-5xl font-bold text-gray-900 mb-4">Learn Without Limits</h1>
      <p className="text-lg text-gray-500 mb-8 max-w-xl">
        Explore thousands of courses taught by expert instructors.
      </p>
      <Link to="/courses" className="bg-purple-600 text-white px-8 py-3 rounded-xl text-lg font-medium hover:bg-purple-700 transition">
        Browse Courses
      </Link>
    </div>
  );
};
export default Home;