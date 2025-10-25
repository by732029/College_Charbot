const mongoose = require('mongoose');
const FAQ = require('./models/FAQ');

// Local MongoDB URI
const MONGO_URI = "mongodb://127.0.0.1:27017/college_chatbot";

const data = [
  // COURSES
  { type: "course", course: { name: "BSc", keywords: ["bsc","science","b.sc"], duration: "3 years", tuitionFee: "₹50,000 per year", miscFee: "₹5,000 per year", examFee: "₹2,000 per year", facilities: ["Library access", "Computer lab", "Sports facility"] } },
  { type: "course", course: { name: "BCom", keywords: ["bcom","commerce","b.com"], duration: "3 years", tuitionFee: "₹40,000 per year", miscFee: "₹4,000 per year", examFee: "₹2,000 per year", facilities: ["Library access", "Computer lab"] } },
  { type: "course", course: { name: "BA", keywords: ["ba","arts","b.a"], duration: "3 years", tuitionFee: "₹35,000 per year", miscFee: "₹3,500 per year", examFee: "₹1,500 per year", facilities: ["Library access"] } },
  { type: "course", course: { name: "BCA", keywords: ["bca","computer application","b.c.a"], duration: "3 years", tuitionFee: "₹45,000 per year", miscFee: "₹5,000 per year", examFee: "₹2,000 per year", facilities: ["Computer lab","WiFi"] } },
  { type: "course", course: { name: "MCA", keywords: ["mca","master computer application"], duration: "2 years", tuitionFee: "₹60,000 per year", miscFee: "₹6,000 per year", examFee: "₹2,500 per year", facilities: ["Computer lab","WiFi","Library access"] } },
  { type: "course", course: { name: "CSE", keywords: ["cse","computer science","engineering"], duration: "4 years", tuitionFee: "₹70,000 per year", miscFee: "₹7,000 per year", examFee: "₹3,000 per year", facilities: ["Computer lab","WiFi","Library access","AI Lab"] } },
  { type: "course", course: { name: "ME", keywords: ["me","mechanical","engineering"], duration: "2 years", tuitionFee: "₹80,000 per year", miscFee: "₹8,000 per year", examFee: "₹3,500 per year", facilities: ["Workshop","Lab","Library"] } },
  { type: "course", course: { name: "CE", keywords: ["ce","civil","engineering"], duration: "2 years", tuitionFee: "₹75,000 per year", miscFee: "₹7,500 per year", examFee: "₹3,000 per year", facilities: ["Workshop","Lab","Library"] } },
  { type: "course", course: { name: "Electrical", keywords: ["ee","electrical","engineering"], duration: "2 years", tuitionFee: "₹75,000 per year", miscFee: "₹7,500 per year", examFee: "₹3,000 per year", facilities: ["Electrical lab","Library"] } },
  { type: "course", course: { name: "MBA", keywords: ["mba","management","business administration"], duration: "2 years", tuitionFee: "₹90,000 per year", miscFee: "₹9,000 per year", examFee: "₹4,000 per year", facilities: ["Library","Computer lab","Conference room"] } },
  { type: "course", course: { name: "Polytechnic", keywords: ["polytechnic","diploma"], duration: "3 years", tuitionFee: "₹45,000 per year", miscFee: "₹4,500 per year", examFee: "₹2,000 per year", facilities: ["Workshop","Lab","Library"] } },
  { type: "course", course: { name: "BPharma", keywords: ["bpharma","pharmacy","b.pharma"], duration: "4 years", tuitionFee: "₹60,000 per year", miscFee: "₹6,000 per year", examFee: "₹2,500 per year", facilities: ["Pharmacy lab","Library"] } },
  { type: "course", course: { name: "DPharma", keywords: ["dpharma","diploma pharmacy","d.pharma"], duration: "2 years", tuitionFee: "₹40,000 per year", miscFee: "₹4,000 per year", examFee: "₹1,500 per year", facilities: ["Pharmacy lab","Library"] } },
  { type: "course", course: { name: "Nursing", keywords: ["nursing","bsc nursing"], duration: "3 years", tuitionFee: "₹50,000 per year", miscFee: "₹5,000 per year", examFee: "₹2,000 per year", facilities: ["Medical lab","Library"] } },

  // GREETING
  { type: "greeting", keywords: ["hi","hello","hey"], responses: ["Good morning! How can I help you?","Good afternoon! How can I help you?","Good evening! How can I help you?"] },

  // FAREWELL
  { type: "farewell", keywords: ["thanks","thank you","bye"], responses: ["Thank you for your query! Have a great day!"] },

  // FALLBACK
  { type: "fallback", responses: ["I'm sorry, I didn't understand that. I can help you with courses, fees, and facilities."] }
];

mongoose.connect(MONGO_URI)
.then(async ()=>{
  console.log("MongoDB connected locally");
  await FAQ.deleteMany({});
  await FAQ.insertMany(data);
  console.log("Database seeded!");
  mongoose.connection.close();
})
.catch(err=>console.error("Seeding error:",err));
