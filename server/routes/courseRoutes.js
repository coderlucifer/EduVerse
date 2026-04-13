const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { createCourse, getAllCourses, getCourseById, addLecture } = require('../controllers/courseController');

router.get('/', getAllCourses);

router.post('/', protect, authorizeRoles('instructor', 'admin'), upload.single('thumbnail'), createCourse);

router.get('/my-courses', protect, async (req, res) => {
  try {
    const userId = req.user._id;
    const courses = await Course.find({ instructor: userId }).sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    console.error('my-courses error:', err.message);
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', getCourseById);

router.post('/:id/lectures', protect, authorizeRoles('instructor', 'admin'), upload.single('video'), addLecture);

router.delete('/:id', protect, authorizeRoles('instructor', 'admin'), async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: 'Course deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;