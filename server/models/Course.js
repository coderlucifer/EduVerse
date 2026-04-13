const mongoose = require('mongoose');

const lectureSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  videoUrl:    { type: String, required: true },
  publicId:    { type: String },
  duration:    { type: Number },
  isFree:      { type: Boolean, default: false },
});

const courseSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, required: true },
  instructor:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  thumbnail:   { type: String, required: true },
  price:       { type: Number, required: true },
  category:    { type: String, required: true },
  level:       { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
  lectures:    [lectureSchema],
  enrolledStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isPublished: { type: Boolean, default: false },
  rating:      { type: Number, default: 0 },
  totalReviews:{ type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);