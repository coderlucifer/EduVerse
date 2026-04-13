import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

const CourseCard = ({ course }) => {
  return (
    <Link to={`/courses/${course._id}`} className="block bg-white rounded-xl shadow hover:shadow-md transition overflow-hidden">
      <img src={course.thumbnail} alt={course.title} className="w-full h-44 object-cover" />
      <div className="p-4">
        <span className="text-xs text-purple-600 font-medium uppercase">{course.category}</span>
        <h3 className="font-semibold text-gray-800 mt-1 line-clamp-2">{course.title}</h3>
        <p className="text-sm text-gray-500 mt-1">{course.instructor?.name}</p>
        <div className="flex items-center gap-1 mt-2">
          <FaStar className="text-yellow-400 text-sm" />
          <span className="text-sm font-medium">{course.rating?.toFixed(1)}</span>
          <span className="text-xs text-gray-400">({course.totalReviews})</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-gray-900">₹{course.price}</span>
          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">{course.level}</span>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;