const router = require('express').Router();
const LearningResource = require('../models/LearningResource');

const DEFAULT_RESOURCES = [
  {
    skill: 'JavaScript / TypeScript',
    title: 'JavaScript Algorithms and Data Structures',
    provider: 'freeCodeCamp',
    type: 'Course',
    duration: '300 hours',
    free: true,
    url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/',
    description: 'Hands-on JavaScript fundamentals with coding challenges.',
  },
  {
    skill: 'React / Angular / Vue',
    title: 'React - The Complete Guide',
    provider: 'Udemy',
    type: 'Course',
    duration: '48.5 hours',
    free: false,
    url: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/',
    description: 'Comprehensive React development from basics to advanced patterns.',
  },
  {
    skill: 'Node.js / Backend Dev',
    title: 'Node.js, Express, MongoDB and More',
    provider: 'Udemy',
    type: 'Course',
    duration: '42 hours',
    free: false,
    url: 'https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/',
    description: 'Backend APIs and production-ready Node.js architecture.',
  },
  {
    skill: 'Python',
    title: 'Python for Everybody',
    provider: 'Coursera',
    type: 'Course',
    duration: '3 months',
    free: true,
    url: 'https://www.coursera.org/specializations/python',
    description: 'Beginner-friendly Python specialization from University of Michigan.',
  },
  {
    skill: 'Data Analysis',
    title: 'Data Analysis with Python',
    provider: 'freeCodeCamp',
    type: 'Course',
    duration: '300 hours',
    free: true,
    url: 'https://www.freecodecamp.org/learn/data-analysis-with-python/',
    description: 'Pandas, NumPy, and real-world analysis projects.',
  },
  {
    skill: 'Machine Learning / AI',
    title: 'Machine Learning Specialization',
    provider: 'Coursera',
    type: 'Course',
    duration: '3 months',
    free: false,
    url: 'https://www.coursera.org/specializations/machine-learning-introduction',
    description: 'Core ML concepts with practical model building.',
  },
  {
    skill: 'SQL / Databases',
    title: 'SQL for Data Science',
    provider: 'Coursera',
    type: 'Course',
    duration: '14 hours',
    free: false,
    url: 'https://www.coursera.org/learn/sql-for-data-science',
    description: 'Practical SQL querying for analysis and applications.',
  },
  {
    skill: 'Cloud Platforms (AWS/Azure/GCP)',
    title: 'AWS Cloud Practitioner Essentials',
    provider: 'AWS Training',
    type: 'Course',
    duration: '6 hours',
    free: true,
    url: 'https://explore.skillbuilder.aws/learn/course/external/view/elearning/134/aws-cloud-practitioner-essentials',
    description: 'Official AWS fundamentals course for cloud basics.',
  },
  {
    skill: 'Docker & Kubernetes',
    title: 'Docker and Kubernetes: The Complete Guide',
    provider: 'Udemy',
    type: 'Course',
    duration: '22.5 hours',
    free: false,
    url: 'https://www.udemy.com/course/docker-and-kubernetes-the-complete-guide/',
    description: 'Containers, orchestration, deployments, and scaling.',
  },
  {
    skill: 'CI/CD Pipelines',
    title: 'GitHub Actions Certification Prep',
    provider: 'LinkedIn Learning',
    type: 'Course',
    duration: '2 hours',
    free: false,
    url: 'https://www.linkedin.com/learning/topics/github-actions',
    description: 'Build automated workflows and CI/CD pipelines.',
  },
  {
    skill: 'Linux / System Admin',
    title: 'Introduction to Linux',
    provider: 'edX',
    type: 'Course',
    duration: '14 weeks',
    free: true,
    url: 'https://www.edx.org/learn/linux/the-linux-foundation-introduction-to-linux',
    description: 'Linux basics and command-line skills for developers.',
  },
  {
    skill: 'Problem Solving',
    title: 'Algorithms, Part I',
    provider: 'Coursera',
    type: 'Course',
    duration: '54 hours',
    free: true,
    url: 'https://www.coursera.org/learn/algorithms-part1',
    description: 'Algorithmic thinking and data structures for engineers.',
  },
];

const ensureResources = async () => {
  const count = await LearningResource.countDocuments();
  if (count > 0) return;
  await LearningResource.insertMany(DEFAULT_RESOURCES);
};

// GET all resources
router.get('/', async (req, res) => {
  try {
    await ensureResources();
    const resources = await LearningResource.find();
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET resources by skill
router.get('/skill/:skillName', async (req, res) => {
  try {
    await ensureResources();
    const resources = await LearningResource.find({
      skill: { $regex: req.params.skillName, $options: 'i' }
    });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET free resources only
router.get('/free', async (req, res) => {
  try {
    await ensureResources();
    const resources = await LearningResource.find({ free: true });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ADD resource
router.post('/add', async (req, res) => {
  try {
    const resource = new LearningResource(req.body);
    await resource.save();
    res.json(resource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;