const Course = require('../models/Course');
const User = require('../models/User');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

const uploadToCloudinary = (buffer, folder, resourceType = 'image') => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: resourceType },
      (error, result) => (error ? reject(error) : resolve(result))
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });
};

exports.createCourse = async (req, res) => {
  try {
    const { title, description, price, category, level } = req.body;
    const result = await uploadToCloudinary(req.file.buffer, 'eduverse/thumbnails');

    const course = await Course.create({
      title, description, price, category, level,
      instructor: req.user._id,
      thumbnail: result.secure_url,
      isPublished: true,         // ← add this line
    });

    await User.findByIdAndUpdate(req.user._id, { $push: { createdCourses: course._id } });
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllCourses = async (req, res) => {
  try {
    const { category, level, search, page = 1, limit = 9 } = req.query;
    const query = {};   // ← only change this line

    if (category) query.category = category;
    if (level) query.level = level;
    if (search) query.title = { $regex: search, $options: 'i' };

    const total = await Course.countDocuments(query);
    const courses = await Course.find(query)
      .populate('instructor', 'name avatar')
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    res.json({ courses, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name avatar bio');
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addLecture = async (req, res) => {
  try {
    const { title, isFree } = req.body;
    const result = await uploadToCloudinary(req.file.buffer, 'eduverse/videos', 'video');

    const course = await Course.findById(req.params.id);
    if (course.instructor.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });

    course.lectures.push({
      title, isFree,
      videoUrl: result.secure_url,
      publicId: result.public_id,
      duration: result.duration,
    });

    await course.save();
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};