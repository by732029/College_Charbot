const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  keywords: [String],
  duration: String,
  tuitionFee: String,
  miscFee: String,
  examFee: String,
  facilities: [String]
});

const FAQSchema = new mongoose.Schema({
  type: { type: String, required: true }, // "course", "greeting", "farewell", "fallback"
  course: CourseSchema, // only for type "course"
  keywords: [String],    // for greeting, farewell
  responses: [String]    // for greeting, farewell, fallback
});

module.exports = mongoose.model('FAQ', FAQSchema);
// models/FAQ.js
// const mongoose = require('mongoose');

// const FAQSchema = new mongoose.Schema({
//   type: { type: String, required: true }, // course, greeting, farewell, fallback

//   // Course fields
//   name: String,
//   keywords: [String],
//   duration: String,
//   tuitionFee: String,
//   miscFee: String,
//   examFee: String,
//   facilities: [String],

//   // Greeting/farewell/fallback
//   responses: [String]
// });

// module.exports = mongoose.model('FAQ', FAQSchema);
