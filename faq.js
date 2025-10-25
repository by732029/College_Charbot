const express = require('express');
const router = express.Router();
const FAQ = require('../models/FAQ');

router.post('/ask', async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ error: "Question is required" });

    const q = question.toLowerCase();
    const words = q.match(/\b\w+\b/g) || []; // split into words
    const faqs = await FAQ.find();

    // --- GREETING ---
    const greeting = faqs.find(f => f.type === "greeting" && f.keywords.some(k => words.includes(k.toLowerCase())));
    if (greeting) {
      const hour = new Date().getHours();
      let reply = greeting.responses[0];
      if (hour >= 12 && hour < 16) reply = greeting.responses[1];
      if (hour >= 16) reply = greeting.responses[2];
      return res.json({ answer: reply });
    }

    // --- COURSES ---
    const courseFaqs = faqs.filter(f => f.type === "course");
    let matchedCourses = [];

    courseFaqs.forEach(c => {
      if (c.course.keywords.some(k => words.includes(k.toLowerCase()))) {
        matchedCourses.push(c);
      }
    });

    if (q.includes("all courses") || q.includes("fee") && matchedCourses.length === 0) {
      matchedCourses = courseFaqs; // fallback: show all courses if "fee" alone
    }

    if (matchedCourses.length > 0) {
      let reply = "";
      matchedCourses.forEach(c => {
        reply += `• ${c.course.name} (${c.course.duration})\n  Tuition Fee: ${c.course.tuitionFee}\n  Miscellaneous Fee: ${c.course.miscFee}\n  Exam Fee: ${c.course.examFee}\n  Facilities: ${c.course.facilities.join(', ')}\n\n`;
      });
      return res.json({ answer: reply });
    }

    // --- FAREWELL ---
    const farewell = faqs.find(f => f.type === "farewell" && f.keywords.some(k => words.includes(k.toLowerCase())));
    if (farewell) return res.json({ answer: farewell.responses[0] });

    // --- FALLBACK ---
    const fallback = faqs.find(f => f.type === "fallback");
    return res.json({ answer: fallback.responses[0] });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
