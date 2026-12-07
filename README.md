# SKILLIFY - Career Skill Gap Analyzer for Undergraduates

### Discover Your Potential. Bridge Your Skill Gaps. Shape Your Future.

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)

---

## Project Information


| Field         | Details                                                  |
| ------------- | -------------------------------------------------------- |
| Project Name  | SKILLIFY – Career Skill Gap Analyzer for Undergraduates |
| Project ID    | ITP_IT_02                                                |
| University    | Sri Lanka Institute of Information Technology (SLIIT)    |
| Campus        | Malabe Campus                                            |
| Academic Year | Year 2, Semester 2                                       |
| Module        | Information Technology Project (ITP)                     |
| Group         | Group 02                                         |
| Project Type  | Academic Group Project                                   |
| Architecture  | MERN Stack                                               |

---

## Project Overview

SKILLIFY is an AI-assisted career development web application designed to help undergraduates identify their strengths, evaluate their technical and soft skills, explore suitable career opportunities, and improve their career readiness.

The platform combines skill assessments, personalized career recommendations, skill gap analysis, learning resources, progress analytics, and conversational AI guidance within a centralized web application.

This project was developed as a collaborative academic group project at SLIIT.

---

## Problem Statement

Many undergraduates face difficulties when transitioning from academic education to the professional IT industry.

Although students acquire academic qualifications, they may lack awareness of:

- The skills required for their desired career paths.
- Their current level of industry readiness.
- Missing technical and soft skills.
- Suitable learning resources.
- Effective career development strategies.

SKILLIFY aims to address these challenges through structured skill evaluation and personalized career development guidance.

---

## Project Objectives

- Evaluate students' technical and soft skills.
- Identify suitable IT career opportunities.
- Compare existing skills against career requirements.
- Identify skill gaps and areas for improvement.
- Recommend relevant learning resources.
- Support continuous learning and career preparation.
- Provide AI-assisted career guidance.
- Monitor student development through visual analytics.

---

## Key Features

### 01. User Authentication

- User registration and login.
- JWT-based authentication.
- Personalized user profiles.
- Access to individual career development dashboards.

### 02. Skill Assessment

- Interactive skill assessment questionnaires.
- Evaluation of technical and soft skills.
- Skill rating and scoring.
- Categorization of skills.
- Storage of assessment results for further analysis.

### 03. Career Path Mapping

- Exploration of IT career opportunities.
- Career-specific skill requirements.
- Required proficiency levels.
- Skill importance weights.
- Career descriptions and industry information.

Example career paths include:

- Software Engineer
- Data Analyst
- Machine Learning / AI Engineer
- DevOps Engineer
- Full Stack Developer
- Cybersecurity Analyst

### 04. Career Recommendation

- Personalized career recommendations.
- Analysis of individual skill profiles.
- Identification of suitable career paths.
- Career relevance and matching scores.

The approved project scope also included machine learning-based career classification.

### 05. Skill Gap Identification

- Comparison of student skills with career requirements.
- Identification of missing and underdeveloped skills.
- Visualization of skill gaps.
- Guidance on areas requiring improvement.

### 06. Learning Resource Recommendation

- Personalized learning recommendations.
- Relevant courses, tutorials and educational materials.
- Resources from platforms such as Coursera, Udemy, freeCodeCamp and AWS Training.
- Learning opportunities aligned with identified skill gaps.

The approved project scope additionally included professional CV generation and CV-based skill analysis.

### 07. Progress Tracking and Analytics

- Monitoring student skill development.
- Tracking progress over time.
- Visual charts and analytical reports.
- Career readiness indicators.
- Support for continuous learning.

### 08. GURU – AI Career Assistant

GURU is an integrated conversational career assistant available within the authenticated application.

It provides an interface for:

- Interactive user onboarding.
- Career-related questions.
- Personalized career guidance.
- Skill development suggestions.
- Learning recommendations.

The application includes Google Gemini AI integration.

### 09. Personalized Dashboard

The dashboard provides a centralized overview of:

- Overall skill assessment scores.
- Recommended career paths.
- Identified skill gaps.
- Suggested learning resources.
- Recent activities.
- Career development progress.

---

## Technology Stack


| Category           | Technologies                    |
| ------------------ | ------------------------------- |
| Frontend           | React.js, JavaScript, HTML, CSS |
| Backend            | Node.js, Express.js             |
| Database           | MongoDB Atlas                   |
| ODM                | Mongoose                        |
| Authentication     | JSON Web Token (JWT)            |
| AI Integration     | Google Gemini API               |
| Data Visualization | Recharts                        |
| Icons              | Lucide React                    |
| API Communication  | REST APIs                       |
| Process Management | Concurrently                    |
| Version Control    | Git and GitHub                  |
| Development Tools  | Visual Studio Code, npm         |

---

## System Architecture

```mermaid
flowchart TD
    A[Student / User] --> B[React Frontend]
    B --> C[Express REST API]
    C --> D[Authentication and Business Logic]
    D --> E[(MongoDB Atlas)]
    D --> F[Google Gemini API]
    B --> G[Dashboard and Analytics]
    B --> H[GURU Chatbot Interface]
```

The application follows a client-server architecture, with a React frontend communicating with a Node.js and Express backend through REST APIs.

MongoDB Atlas is used for application data storage, while Google Gemini integration supports AI-assisted functionality.

---

## Application Screenshots

The following screenshots showcase the original SKILLIFY application and its core functionalities.

### Home Page

![Home Page](screenshots/home-1.png)

![Home Page Features](screenshots/home-2.png)

### User Login

![Login](screenshots/login.png)

### User Registration

![Registration](screenshots/register.png)

### Personalized Dashboard

![Dashboard](screenshots/dashboard.png)

### Skill Assessment

![Skill Assessment](screenshots/skill-assessment.png)

### Career Recommendation

![Career Recommendation](screenshots/career-recommendation.png)

### Skill Gap Identification

![Skill Gap Analysis](screenshots/skill-gap-analysis.png)

### Learning Resource Recommendation

![Learning Resources](screenshots/learning-resources.png)

### Progress Tracking and Analytics

![Progress Tracking](screenshots/progress-tracking.png)

### GURU - AI Career Assistant

![GURU Chatbot](screenshots/guru-chatbot.png)

---

## Project Structure

```text
career-skill-gap/
|
|-- backend/
|   |-- routes/
|   |-- models/
|   |-- middleware/
|   |-- seedCareers.js
|   |-- seedResources.js
|   |-- seedSkills.js
|   |-- server.js
|   |-- .env.example
|   |-- package.json
|
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |-- api.js
|   |   |-- App.js
|   |-- public/
|   |-- package.json
|
|-- .gitignore
|-- package.json
|-- README.md
```

---

## Getting Started

### Prerequisites

Ensure the following are available:

- Node.js and npm
- Git
- MongoDB Atlas account or a suitable MongoDB instance
- Google AI API credentials for AI-assisted features
- Visual Studio Code or another code editor

The application was locally run using Node.js v24.13.1 and npm v11.8.0.

### Step 1 – Clone the Repository

```bash
git clone https://github.com/ManjaliMalewana/SKILLIFY-Career-Skill-Gap-Analyzer.git
```

```bash
cd SKILLIFY-Career-Skill-Gap-Analyzer
```

Repository access is required while the repository is private.

### Step 2 – Configure Environment Variables

Create a file named `.env` inside the backend directory using `.env.example` as a reference.

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
GOOGLE_AI_API_KEY=your_google_ai_api_key
GEMINI_MODEL=your_gemini_model
```

Use your own authorized database and API credentials.

Never commit actual database credentials, API keys or JWT secrets to GitHub.

### Step 3 – Install Dependencies

From the root project directory, run:

```bash
npm run install:all
```

### Step 4 – Run the Application

```bash
npm run dev
```

The frontend and backend development servers will start simultaneously.


| Service          | URL                       |
| ---------------- | ------------------------- |
| Frontend         | http://localhost:3000     |
| Backend          | http://localhost:5000     |
| Backend API Base | http://localhost:5000/api |

### Database Seeding

The project contains three scripts for populating predefined application data:


| Script           | Purpose                         |
| ---------------- | ------------------------------- |
| seedCareers.js   | Initial career path information |
| seedSkills.js    | Technical and soft skills       |
| seedResources.js | Learning resources              |

These scripts delete and replace records in their respective collections.

Only execute them against an authorized development or test database. Do not execute them against a shared or production database without permission and a backup.

---

## Troubleshooting

### MongoDB Connection Error

- Verify the MONGODB_URI environment variable.
- Ensure the database cluster is active.
- Check the MongoDB Atlas IP Access List.
- Verify database user permissions.

### Frontend or Backend Port Conflict

Check whether ports 3000 and 5000 are already in use.

Ensure the frontend API configuration matches the backend port.

### AI Assistant Configuration

- Verify the Google AI API key.
- Ensure the configured Gemini model is available.
- Check backend logs for AI-related errors.

### Dependency Installation Issues

Verify the Node.js and npm versions and rerun the installation command if required.

---

## Project Team

### SLIIT – Group 02


| No. | Team Member      | Assigned Feature Area            |
| --- | ---------------- | -------------------------------- |
| 01  | Malewana G.I.D.M | Skill Assessment                 |
| 02  | Kalendra G.K.A   | Career Path Mapping              |
| 03  | Supeshala R.D.M  | Career Recommendation            |
| 04  | Perera P.N.D     | Skill Gap Identification         |
| 05  | Wickrama H.H.R   | Learning Resource Recommendation |
| 06  | Sampath D.A.P    | Progress Tracking and Analytics  |

The assigned feature areas are based on the official project topic approval document.

This project represents the collective academic work of the group. The assigned feature areas do not necessarily represent exclusive implementation ownership.

---

## Individual Contribution – Malewana G.I.D.M

Assigned feature area: Skill Assessment.

Individual contributions included:

- Project research.
- UML diagrams and system design.
- Project documentation.
- Software testing and validation.
- Test case preparation.
- Academic project presentations.
- Collaboration with group members.

Following the academic project, additional portfolio preparation included:

- Running the original application locally.
- Troubleshooting MongoDB connectivity.
- Verifying application login and dashboard functionality.
- Improving environment variable configuration.
- Removing hard-coded database credentials from seeding scripts.
- Configuring Git and GitHub.
- Improving project documentation.

The original application design and functionality have been preserved.

---

## Acknowledgements

Special appreciation to all six group members for their contributions, collaboration and support throughout the Information Technology Project.

Particular acknowledgement goes to Supeshala R.D.M for leading the website implementation, including the integrated GURU chatbot, and to the senior student who provided technical guidance and development support.

We also acknowledge the academic guidance provided through the SLIIT Information Technology Project module.

---

## Original Group Repositories

- [Career Skill Gap Analyzer](https://github.com/muvindusupeshala/Career-Skill-Gap-Analyzer)
- [Frontend Repository](https://github.com/muvindusupeshala/Career-Skill-Gap-Analyzer-FrontEnd)
- [Backend Repository](https://github.com/muvindusupeshala/Career-Skill-Gap-Analyzer-BackEnd)

This repository is a portfolio-oriented copy of the original academic group project, retaining the original application and providing additional setup documentation and configuration security improvements.

---

## Security and Privacy

The following files are excluded from version control:

- Environment configuration containing actual credentials.
- Private database exports.
- Uploaded CVs and personal documents.
- Node.js dependencies.
- Backup archives.
- Generated build files.

Users should configure their own authorized database and API credentials before running the application.

---

## Project Status

Academic group project completed.

The original application has been run locally, with login and dashboard functionality verified. Full feature-level testing is not claimed.

---

## Usage and Attribution

This repository documents an academic group project.

Ownership and credit remain with the original project team and relevant contributors. Reuse and redistribution are subject to applicable permissions.

---

### SKILLIFY

**Helping undergraduates turn their potential into professional readiness.**

SLIIT | Information Technology Project | Group 02



