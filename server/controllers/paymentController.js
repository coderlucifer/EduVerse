const crypto = require('crypto');
const Order = require('../models/Order');
const Course = require('../models/Course');
const User = require('../models/User');

exports.createOrder = async (req, res) => {
  try {
    const Razorpay = require('razorpay');
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const course = await Course.findById(req.params.courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    const alreadyEnrolled = course.enrolledStudents.includes(req.user._id);
    if (alreadyEnrolled)
      return res.status(400).json({ message: 'Already enrolled' });

    const razorpayOrder = await razorpay.orders.create({
      amount: course.price * 100,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
    });

    const order = await Order.create({
      user: req.user._id,
      course: course._id,
      amount: course.price,
      razorpayOrderId: razorpayOrder.id,
    });

    res.json({ order, razorpayOrder, key: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSig = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expectedSig !== razorpay_signature)
      return res.status(400).json({ message: 'Payment verification failed' });

    const order = await Order.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      { razorpayPaymentId: razorpay_payment_id, status: 'paid' },
      { returnDocument: 'after' }
    );

    await Course.findByIdAndUpdate(order.course, {
      $push: { enrolledStudents: req.user._id },
    });
    await User.findByIdAndUpdate(req.user._id, {
      $push: { enrolledCourses: order.course },
    });

    res.json({ message: 'Payment successful', order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};