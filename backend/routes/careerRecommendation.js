const router = require('express').Router();
const protect = require('../middleware/auth');
const CareerRecommendation = require('../models/CareerRecommendation');
const Assessment = require('../models/Assessment');
const CareerPath = require('../models/CareerPath');

const DEFAULT_CAREER_PATHS = [
  {
    title: 'Software Engineer',
    description: 'Build and maintain software applications and backend services.',
    demand: 'Very High',
    growth: 'High',
    requiredSkills: [
      { skillName: 'JavaScript / TypeScript', requiredLevel: 3 },
      { skillName: 'Node.js / Backend Dev', requiredLevel: 3 },
      { skillName: 'SQL / Databases', requiredLevel: 2 },
      { skillName: 'Problem Solving', requiredLevel: 3 },
    ],
  },
  {
    title: 'Full Stack Developer',
    description: 'Deliver end-to-end web features across frontend and backend.',
    demand: 'High',
    growth: 'High',
    requiredSkills: [
      { skillName: 'JavaScript / TypeScript', requiredLevel: 3 },
      { skillName: 'React / Angular / Vue', requiredLevel: 3 },
      { skillName: 'Node.js / Backend Dev', requiredLevel: 2 },
      { skillName: 'SQL / Databases', requiredLevel: 2 },
    ],
  },
  {
    title: 'Data Analyst',
    description: 'Analyze data to create insights and support business decisions.',
    demand: 'High',
    growth: 'High',
    requiredSkills: [
      { skillName: 'Data Analysis', requiredLevel: 3 },
      { skillName: 'SQL / Databases', requiredLevel: 2 },
      { skillName: 'Python', requiredLevel: 2 },
      { skillName: 'Statistics & Probability', requiredLevel: 2 },
    ],
  },
  {
    title: 'ML/AI Engineer',
    description: 'Build machine learning models and AI-powered applications.',
    demand: 'Very High',
    growth: 'Very High',
    requiredSkills: [
      { skillName: 'Machine Learning / AI', requiredLevel: 3 },
      { skillName: 'Python', requiredLevel: 3 },
      { skillName: 'Data Analysis', requiredLevel: 2 },
      { skillName: 'Statistics & Probability', requiredLevel: 3 },
    ],
  },
  {
    title: 'DevOps Engineer',
    description: 'Automate deployment pipelines and operate cloud infrastructure.',
    demand: 'High',
    growth: 'High',
    requiredSkills: [
      { skillName: 'Cloud Platforms (AWS/Azure/GCP)', requiredLevel: 3 },
      { skillName: 'Docker & Kubernetes', requiredLevel: 3 },
      { skillName: 'CI/CD Pipelines', requiredLevel: 2 },
      { skillName: 'Linux / System Admin', requiredLevel: 3 },
    ],
  },
];

// Calculate match score
const calcScore = (userSkills, required) => {
  const keys = Object.keys(required);
  if (keys.length === 0) return 0;
  const total = keys.reduce((sum, skill) => {
    const userLevel = userSkills[skill] || 0;
    const reqLevel = required[skill];
    if (!reqLevel) return sum;
    return sum + Math.min(userLevel / reqLevel, 1);
  }, 0);
  return Math.round((total / keys.length) * 100);
};

const normalizeSkills = (skills) => {
  if (!skills) return {};
  if (skills instanceof Map) return Object.fromEntries(skills);
  if (typeof skills.toObject === 'function') return skills.toObject();
  return skills;
};

const ensureCareerPaths = async () => {
  let allPaths = await CareerPath.find();
  if (!allPaths.length) {
    await CareerPath.insertMany(DEFAULT_CAREER_PATHS);
    allPaths = await CareerPath.find();
  }
  return allPaths;
};

const buildRecommendations = (userSkills, allPaths) => allPaths
  .map((path) => {
    const requiredMap = (path.requiredSkills || []).reduce((acc, item) => {
      if (item?.skillName) acc[item.skillName] = item.requiredLevel || 0;
      return acc;
    }, {});
    return { careerTitle: path.title, matchScore: calcScore(userSkills, requiredMap) };
  })
  .sort((a, b) => b.matchScore - a.matchScore)
  .map((rec, i) => ({ ...rec, rank: i + 1 }));

const generateAndSave = async (userId) => {
  const assessment = await Assessment.findOne({ userId });
  if (!assessment) return null;

  const userSkills = normalizeSkills(assessment.skills);
  const allPaths = await ensureCareerPaths();
  const recommendations = buildRecommendations(userSkills, allPaths);
  if (!recommendations.length) return null;

  const topCareer = recommendations[0].careerTitle;
  const existing = await CareerRecommendation.findOne({ userId });

  if (existing) {
    return CareerRecommendation.findByIdAndUpdate(
      existing._id,
      { recommendations, topCareer, assessmentId: assessment._id, generatedAt: new Date() },
      { new: true }
    );
  }

  const recommendation = new CareerRecommendation({
    userId,
    assessmentId: assessment._id,
    recommendations,
    topCareer,
  });
  await recommendation.save();
  return recommendation;
};

// GENERATE & SAVE recommendation
router.post('/generate', protect, async (req, res) => {
  try {
    const recommendation = await generateAndSave(req.user.id);
    if (!recommendation) {
      return res.status(404).json({ message: 'No assessment found. Complete the assessment/chatbot first.' });
    }
    res.json(recommendation);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET my recommendations
router.get('/me', protect, async (req, res) => {
  try {
    let recommendation = await CareerRecommendation.findOne({ userId: req.user.id });
    if (!recommendation || !Array.isArray(recommendation.recommendations) || recommendation.recommendations.length === 0) {
      recommendation = await generateAndSave(req.user.id);
    }
    res.json(recommendation || null);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
