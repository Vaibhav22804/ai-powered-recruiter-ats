import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Mock Candidate Database Profile Matrix
let candidates = [
  { id: 1, name: "Amit Sharma", skills: "React, JavaScript, Tailwind CSS", stage: "Applied", score: 0 },
  { id: 2, name: "Sneha Reddy", skills: "Python, Django, REST APIs, SQL", stage: "Screening", score: 0 },
  { id: 3, name: "Rahul Verma", skills: "React, Node.js, Express, MongoDB", stage: "Interview", score: 0 },
  { id: 4, name: "Kriti Malhotra", skills: "HTML, CSS, Graphic Design, Figma", stage: "Applied", score: 0 }
];

// Simple AI Keyword-Matching Algorithm
const calculateMatchScore = (candidateSkills, jobKeywords) => {
  if (!jobKeywords) return 0;
  const keywords = jobKeywords.toLowerCase().split(',').map(k => k.trim());
  const skills = candidateSkills.toLowerCase();
  
  let matches = 0;
  keywords.forEach(keyword => {
    if (skills.includes(keyword)) matches++;
  });
  
  return Math.round((matches / keywords.length) * 100);
};

// Route to fetch all applicants
app.get('/api/candidates', (req, res) => {
  res.json(candidates);
});

// Route to run the AI Screening process against a Job Description
app.post('/api/screen', (req, res) => {
  const { requiredSkills } = req.body;
  
  candidates = candidates.map(candidate => {
    const score = calculateMatchScore(candidate.skills, requiredSkills);
    // Automatically advance high matching scores
    let stage = candidate.stage;
    if (score >= 70) stage = "Interview";
    else if (score > 0 && score < 70) stage = "Screening";
    
    return { ...candidate, score, stage };
  });

  res.json({ success: true, candidates });
});

app.listen(PORT, () => {
  console.log(`🚀 AI Recruitment Engine running on http://localhost:${PORT}`);
});