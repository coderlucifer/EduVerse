import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../utils/api';
import toast from 'react-hot-toast';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [activeLecture, setActiveLecture] = useState(null);

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const res = await api.get('/courses/' + id);
      setCourse(res.data);
      if (user) {
        const enrolled = res.data.enrolledStudents.includes(user._id);
        setIsEnrolled(enrolled);
        if (enrolled && res.data.lectures.length > 0) {
          setActiveLecture(res.data.lectures[0]);
        }
      }
    } catch (err) {
      toast.error('Course not found');
      navigate('/courses');
    } finally {
      setLoading(false);
    }
  };

  const handleBuyNow = async () => {
    if (!user) {
      toast.error('Please login first');
      navigate('/login');
      return;
    }
    setBuying(true);
    try {
      await api.post('/payments/free-enroll/' + id);
      toast.success('Enrolled successfully!');
      setIsEnrolled(true);
      fetchCourse();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setBuying(false);
    }
  };

  if (loading) return <div className="text-center mt-20 text-gray-500">Loading...</div>;
  if (!course) return null;

  const lectures = course.lectures || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* If enrolled — show video player layout */}
      {isEnrolled && activeLecture ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Video Player */}
          <div className="lg:col-span-2">
            <div className="bg-black rounded-2xl overflow-hidden aspect-video">
              <video
                key={activeLecture.videoUrl}
                src={activeLecture.videoUrl}
                controls
                autoPlay
                className="w-full h-full"
              />
            </div>
            <div className="mt-4">
              <h2 className="text-xl font-bold text-gray-900">{activeLecture.title}</h2>
              <p className="text-gray-500 mt-1">{course.title}</p>
            </div>
          </div>

          {/* Lecture List Sidebar */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-gray-800 mb-3">
              Course Content ({lectures.length} lectures)
            </h3>
            <div className="border rounded-xl overflow-hidden">
              {lectures.map((lecture, index) => {
                const isActive = activeLecture.title === lecture.title;
                return (
                  <button
                    key={index}
                    onClick={() => setActiveLecture(lecture)}
                    className={`w-full text-left flex items-center gap-3 px-4 py-3 border-b last:border-0 transition ${isActive ? 'bg-purple-50 border-l-4 border-l-purple-600' : 'bg-white hover:bg-gray-50'}`}
                  >
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${isActive ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                      {index + 1}
                    </div>
                    <span className={`text-sm ${isActive ? 'text-purple-700 font-medium' : 'text-gray-700'}`}>
                      {lecture.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      ) : (

        /* Not enrolled — show course info + buy card */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <span className="text-sm text-purple-600 font-medium uppercase">{course.category}</span>
            <h1 className="text-3xl font-bold text-gray-900 mt-2">{course.title}</h1>
            <p className="text-gray-600 mt-3">{course.description}</p>

            <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
              <span>{course.rating || 0} stars</span>
              <span>{course.enrolledStudents.length} students</span>
              <span>{lectures.length} lectures</span>
              <span className="capitalize bg-gray-100 px-2 py-0.5 rounded">{course.level}</span>
            </div>
            <p className="mt-3 text-sm text-gray-500">
              By <span className="text-purple-600 font-medium">{course.instructor ? course.instructor.name : ''}</span>
            </p>

            {/* Lectures Preview */}
            <div className="mt-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Course Content</h2>
              {lectures.length === 0 ? (
                <p className="text-gray-400">No lectures added yet.</p>
              ) : (
                <div className="border rounded-xl overflow-hidden">
                  {lectures.map((lecture, index) => (
                    <div key={index} className="flex items-center justify-between px-4 py-3 border-b last:border-0 bg-white">
                      <div className="flex items-center gap-3">
                        <span className="text-gray-400">🔒</span>
                        <span className="text-sm text-gray-700">{lecture.title}</span>
                      </div>
                      {lecture.isFree && (
                        <span className="text-xs text-green-600 font-medium">Free Preview</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Buy Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 bg-white border rounded-2xl shadow-lg overflow-hidden">
              <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <p className="text-3xl font-bold text-gray-900">Rs.{course.price}</p>
                <button
                  onClick={handleBuyNow}
                  disabled={buying}
                  className="w-full mt-4 bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 disabled:opacity-60"
                >
                  {buying ? 'Processing...' : 'Buy Now'}
                </button>
                <ul className="mt-4 text-sm text-gray-500 space-y-2">
                  <li>✅ Full lifetime access</li>
                  <li>✅ Access on mobile and desktop</li>
                  <li>✅ Certificate of completion</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseDetail;