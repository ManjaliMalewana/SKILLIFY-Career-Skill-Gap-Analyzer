const mongoose = require('mongoose');
const Skill = require('./models/Skill');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const skillsData = [
  { skillId: 'js_ts', skillName: 'JavaScript / TypeScript', skillType: 'technical', category: 'Programming & Development', description: 'JS/TS dev' },
  { skillId: 'py', skillName: 'Python', skillType: 'technical', category: 'Programming & Development', description: 'Python dev' },
  { skillId: 'java_kotlin', skillName: 'Java / Kotlin', skillType: 'technical', category: 'Programming & Development', description: 'Java/Kotlin dev' },
  { skillId: 'react_vue', skillName: 'React / Angular / Vue', skillType: 'technical', category: 'Programming & Development', description: 'Frontend frameworks' },
  { skillId: 'node_backend', skillName: 'Node.js / Backend Dev', skillType: 'technical', category: 'Programming & Development', description: 'Backend JS' },
  { skillId: 'sql_db', skillName: 'SQL / Databases', skillType: 'technical', category: 'Programming & Development', description: 'Databases' },
  { skillId: 'data_analysis', skillName: 'Data Analysis', skillType: 'technical', category: 'Data & Analytics', description: 'Analytics' },
  { skillId: 'ml_ai', skillName: 'Machine Learning / AI', skillType: 'technical', category: 'Data & Analytics', description: 'AI/ML' },
  { skillId: 'data_viz', skillName: 'Data Visualization', skillType: 'technical', category: 'Data & Analytics', description: 'Dataviz' },
  { skillId: 'stats_prob', skillName: 'Statistics & Probability', skillType: 'technical', category: 'Data & Analytics', description: 'Stats' },
  { skillId: 'cloud_platforms', skillName: 'Cloud Platforms (AWS/Azure/GCP)', skillType: 'technical', category: 'Infrastructure & DevOps', description: 'Cloud' },
  { skillId: 'docker_kube', skillName: 'Docker & Kubernetes', skillType: 'technical', category: 'Infrastructure & DevOps', description: 'Containers' },
  { skillId: 'ci_cd', skillName: 'CI/CD Pipelines', skillType: 'technical', category: 'Infrastructure & DevOps', description: 'CI/CD' },
  { skillId: 'linux_sysadmin', skillName: 'Linux / System Admin', skillType: 'technical', category: 'Infrastructure & DevOps', description: 'Sysadmin' },
  { skillId: 'prob_solving', skillName: 'Problem Solving', skillType: 'soft', category: 'Soft Skills', description: 'Problem solving skills' },
  { skillId: 'communication', skillName: 'Communication', skillType: 'soft', category: 'Soft Skills', description: 'Comm skills' },
  { skillId: 'teamwork', skillName: 'Teamwork & Collaboration', skillType: 'soft', category: 'Soft Skills', description: 'Teamwork' },
  { skillId: 'time_management', skillName: 'Time Management', skillType: 'soft', category: 'Soft Skills', description: 'Time management' },
  { skillId: 'leadership', skillName: 'Leadership', skillType: 'soft', category: 'Soft Skills', description: 'Leadership' }
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  await Skill.deleteMany({});
  await Skill.insertMany(skillsData);
  console.log('Successfully seeded skills');
  process.exit();
}
seed();
