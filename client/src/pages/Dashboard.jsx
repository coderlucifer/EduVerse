import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../utils/api';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/auth/profile');
      setEnrolledCourses(res.data.enrolledCourses || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return (
    <div className="text-center mt-20">
      Please <Link to="/login" className="text-purple-600">login</Link> first.
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">

      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-900 mb-1">Welcome, {user.name}!</h1>
      <p className="text-gray-500 mb-8">
        Role: <span className="capitalize font-medium text-purple-600">{user.role}</span>
      </p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-purple-50 rounded-xl p-6 text-center">
          <p className="text-3xl font-bold text-purple-600">{enrolledCourses.length}</p>
          <p className="text-gray-600 mt-1">Enrolled Courses</p>
        </div>
        <div className="bg-green-50 rounded-xl p-6 text-center">
          <p className="text-3xl font-bold text-green-600">0</p>
          <p className="text-gray-600 mt-1">Completed</p>
        </div>
        <div className="bg-orange-50 rounded-xl p-6 text-center">
          <p className="text-3xl font-bold text-orange-500">0</p>
          <p className="text-gray-600 mt-1">Certificates</p>
        </div>
      </div>

      {/* My Courses */}
      <h2 className="text-xl font-semibold text-gray-800 mb-4">My Courses</h2>

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : enrolledCourses.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-2xl">
          <p className="text-gray-400 text-lg mb-4">You haven't enrolled in any courses yet.</p>
          <Link
            to="/courses"
            className="bg-purple-600 text-white px-6 py-2.5 rounded-xl hover:bg-purple-700"
          >
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrolledCourses.map((course) => (
            <div key={course._id} className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 line-clamp-2">{course.title}</h3>
                <p className="text-sm text-gray-500 mt-1 capitalize">{course.level}</p>
                <div className="mt-3 flex gap-2">
                  <Link
                    to={`/courses/${course._id}`}
                    className="flex-1 text-center bg-purple-600 text-white py-2 rounded-lg text-sm hover:bg-purple-700"
                  >
                    Continue Learning
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;