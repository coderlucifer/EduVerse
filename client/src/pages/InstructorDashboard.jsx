import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../utils/api';
import toast from 'react-hot-toast';

const LectureItem = ({ lecture, index }) => {
  const title = lecture.title;
  const isFree = lecture.isFree;
  const videoUrl = lecture.videoUrl;

  return (
    <div className="flex items-center justify-between bg-white border rounded-lg px-4 py-2">
      <div className="flex items-center gap-2">
        <span className="text-purple-600 font-medium text-sm">#{index + 1}</span>
        <span className="text-sm text-gray-700">{title}</span>
      </div>
      <div className="flex items-center gap-2">
        {isFree && (
          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">Free</span>
        )}
        {videoUrl && (
          <a href={videoUrl} target="_blank" rel="noreferrer" className="text-xs text-purple-600 hover:underline">Preview</a>
        )}
      </div>
    </div>
  );
};

const LectureForm = ({ onSubmit, uploading }) => {
  const [title, setTitle] = useState('');
  const [isFree, setIsFree] = useState(false);
  const [videoFile, setVideoFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, isFree, videoFile });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border rounded-xl p-4 space-y-3">
      <h5 className="font-medium text-gray-800">Add New Lecture</h5>
      <input
        type="text"
        placeholder="Lecture title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        required
      />
      <div>
        <label className="block text-sm text-gray-600 mb-1">Video File</label>
        <input
          type="file"
          accept="video/*"
          onChange={(e) => setVideoFile(e.target.files[0])}
          className="w-full border rounded-lg px-4 py-2 text-sm"
          required
        />
      </div>
      <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
        <input
          type="checkbox"
          checked={isFree}
          onChange={(e) => setIsFree(e.target.checked)}
          className="rounded"
        />
        Mark as Free Preview
      </label>
      <button
        type="submit"
        disabled={uploading}
        className="w-full bg-purple-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-purple-700 disabled:opacity-60"
      >
        {uploading ? 'Uploading... please wait' : 'Upload Lecture'}
      </button>
    </form>
  );
};

const CourseRow = ({ course, isSelected, onToggle, onDelete, onLectureSubmit, uploading }) => {
  const [showForm, setShowForm] = useState(false);

  const lectureCount = course.lectures ? course.lectures.length : 0;
  const studentCount = course.enrolledStudents ? course.enrolledStudents.length : 0;
  const revenue = course.price * studentCount;

  const handleLectureSubmit = (data) => {
    onLectureSubmit(data);
    setShowForm(false);
  };

  return (
    <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
      <div className="flex gap-4 items-center p-4">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-24 h-16 object-cover rounded-lg flex-shrink-0"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{course.title}</h3>
          <div className="flex gap-3 mt-1 text-sm text-gray-500">
            <span>Rs.{course.price}</span>
            <span>|</span>
            <span>{studentCount} students</span>
            <span>|</span>
            <span>{lectureCount} lectures</span>
            <span>|</span>
            <span className="capitalize">{course.level}</span>
          </div>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={onToggle}
            className="px-4 py-1.5 border border-purple-300 text-purple-600 rounded-lg text-sm hover:bg-purple-50"
          >
            {isSelected ? 'Hide' : 'Manage'}
          </button>
          <button
            onClick={onDelete}
            className="px-4 py-1.5 border border-red-300 text-red-500 rounded-lg text-sm hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>

      {isSelected && (
        <div className="border-t bg-gray-50 p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-gray-800">Lectures ({lectureCount})</h4>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-purple-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-purple-700"
            >
              {showForm ? 'Cancel' : '+ Add Lecture'}
            </button>
          </div>

          {lectureCount === 0 && (
            <p className="text-gray-400 text-sm mb-3">No lectures yet. Add your first one!</p>
          )}

          {lectureCount > 0 && (
            <div className="space-y-2 mb-4">
              {course.lectures.map((lecture, index) => (
                <LectureItem key={index} lecture={lecture} index={index} />
              ))}
            </div>
          )}

          {showForm && (
            <LectureForm onSubmit={handleLectureSubmit} uploading={uploading} />
          )}
        </div>
      )}
    </div>
  );
};

const InstructorDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      const res = await api.get('/courses/my-courses');
      setCourses(res.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const deleteCourse = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await api.delete('/courses/' + id);
      setCourses(courses.filter((c) => c._id !== id));
      toast.success('Course deleted');
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const handleLectureSubmit = async (courseId, data) => {
    if (!data.videoFile) return toast.error('Please select a video');
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('isFree', data.isFree);
      formData.append('video', data.videoFile);
      await api.post('/courses/' + courseId + '/lectures', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Lecture added!');
      fetchMyCourses();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add lecture');
    } finally {
      setUploading(false);
    }
  };

  const totalStudents = courses.reduce((sum, c) => {
    return sum + (c.enrolledStudents ? c.enrolledStudents.length : 0);
  }, 0);

  const totalRevenue = courses.reduce((sum, c) => {
    const students = c.enrolledStudents ? c.enrolledStudents.length : 0;
    return sum + (c.price * students);
  }, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Instructor Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back, {user ? user.name : ''}</p>
        </div>
        <Link
          to="/create-course"
          className="bg-purple-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-purple-700"
        >
          + New Course
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-purple-50 rounded-xl p-6 text-center">
          <p className="text-3xl font-bold text-purple-600">{courses.length}</p>
          <p className="text-gray-600 mt-1">Total Courses</p>
        </div>
        <div className="bg-green-50 rounded-xl p-6 text-center">
          <p className="text-3xl font-bold text-green-600">{totalStudents}</p>
          <p className="text-gray-600 mt-1">Total Students</p>
        </div>
        <div className="bg-orange-50 rounded-xl p-6 text-center">
          <p className="text-3xl font-bold text-orange-500">Rs.{totalRevenue}</p>
          <p className="text-gray-600 mt-1">Total Revenue</p>
        </div>
      </div>

      <h2 className="text-xl font-semibold text-gray-800 mb-4">My Courses</h2>

      {loading && (
        <p className="text-gray-400 text-center py-10">Loading...</p>
      )}

      {!loading && courses.length === 0 && (
        <div className="text-center py-16 bg-gray-50 rounded-2xl">
          <p className="text-gray-400 text-lg mb-4">No courses yet</p>
          <Link to="/create-course" className="bg-purple-600 text-white px-6 py-2 rounded-xl">
            Create Your First Course
          </Link>
        </div>
      )}

      {!loading && courses.length > 0 && (
        <div className="space-y-4">
          {courses.map((course) => (
            <CourseRow
              key={course._id}
              course={course}
              isSelected={selectedId === course._id}
              onToggle={() => setSelectedId(selectedId === course._id ? null : course._id)}
              onDelete={() => deleteCourse(course._id)}
              onLectureSubmit={(data) => handleLectureSubmit(course._id, data)}
              uploading={uploading}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default InstructorDashboard;