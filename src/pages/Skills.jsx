import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, LinearProgress, Chip } from '@mui/material';

import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import WebIcon from '@mui/icons-material/Web';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import BuildIcon from '@mui/icons-material/Build';

import styles from '../styles/Skills.module.css';

/* ===========================
   TECHNICAL SKILLS DATA
=========================== */
const technicalSkills = [
  { name: 'HTML', level: 95, icon: <CodeIcon />, category: 'Frontend' },
  { name: 'CSS', level: 90, icon: <CodeIcon />, category: 'Frontend' },
  { name: 'JavaScript', level: 88, icon: <CodeIcon />, category: 'Frontend' },
  { name: 'TypeScript', level: 75, icon: <CodeIcon />, category: 'Frontend' },
  { name: 'React', level: 88, icon: <WebIcon />, category: 'Frontend' },
  { name: 'React Native', level: 85, icon: <SmartphoneIcon />, category: 'Mobile' },
  { name: 'Node.js', level: 85, icon: <CodeIcon />, category: 'Backend' },
  { name: 'Express.js', level: 82, icon: <CodeIcon />, category: 'Backend' },
  { name: 'Python', level: 88, icon: <CodeIcon />, category: 'Backend' },
  { name: 'MySQL', level: 82, icon: <StorageIcon />, category: 'Database' },
  { name: 'MongoDB', level: 78, icon: <StorageIcon />, category: 'Database' },
  { name: 'Firebase', level: 80, icon: <WebIcon />, category: 'Backend' },
  { name: 'Bootstrap', level: 90, icon: <WebIcon />, category: 'Frontend' },
  { name: 'Material UI', level: 85, icon: <WebIcon />, category: 'Frontend' },
  { name: 'Git & GitHub', level: 90, icon: <CodeIcon />, category: 'Tools' },
];

/* ===========================
   PROFESSIONAL SKILLS
=========================== */
const professionalSkills = [
  { name: 'Creativity', level: 90, icon: <EmojiObjectsIcon /> },
  { name: 'Problem Solving', level: 85, icon: <CodeIcon /> },
  { name: 'Teamwork', level: 88, icon: <BuildIcon /> },
  { name: 'Communication', level: 80, icon: <EmojiObjectsIcon /> },
  { name: 'Time Management', level: 85, icon: <BuildIcon /> },
  { name: 'Leadership', level: 80, icon: <BuildIcon /> },
  { name: 'Adaptability', level: 90, icon: <EmojiObjectsIcon /> },
];

/* ===========================
   TOOLS & PLATFORMS
=========================== */
const tools = [
  'VS Code',
  'Postman',
  'Figma',
  'Git',
  'Trello',
  'Linux',
];

function Skills() {
  // Average technical skill level
  const avgSkill =
    Math.round(
      technicalSkills.reduce((total, skill) => total + skill.level, 0) /
        technicalSkills.length
    );

  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>Skills | Gayatri Choudhury</title>
        <meta
          name="description"
          content="Technical and professional skills of Gayatri Choudhury including web development, backend technologies, and modern tools."
        />
        <meta
          name="keywords"
          content="Gayatri Choudhury skills, React, JavaScript, Node.js, HTML, CSS, Web Developer skills"
        />
        <link rel="canonical" href="https://gayatri-portfolio.com/skills" />
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h2" className={styles.title}>
          My Skills
        </Typography>

        <Typography className={styles.subtitle}>
          Technologies I work with and skills I’ve developed over time
        </Typography>

        {/* ================= TECHNICAL SKILLS ================= */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}>
            <CodeIcon /> Technical Skills
          </Typography>

          <Typography className={styles.avgSkill}>
            Average proficiency: {avgSkill}%
          </Typography>

          <Box className={styles.skillsList}>
            {technicalSkills.map((skill, index) => (
              <Box key={index} className={styles.skillItem}>
                <Box className={styles.skillHeader}>
                  {skill.icon}
                  <Typography className={styles.skillName}>
                    {skill.name}
                  </Typography>
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={skill.level}
                  className={styles.progressBar}
                />

                <Typography className={styles.skillLevel}>
                  {skill.level}%
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* ================= PROFESSIONAL SKILLS ================= */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}>
            <EmojiObjectsIcon /> Professional Skills
          </Typography>

          <Box className={styles.skillsList}>
            {professionalSkills.map((skill, index) => (
              <Box key={index} className={styles.skillItem}>
                <Box className={styles.skillHeader}>
                  {skill.icon}
                  <Typography className={styles.skillName}>
                    {skill.name}
                  </Typography>
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={skill.level}
                  className={styles.progressBar}
                />

                <Typography className={styles.skillLevel}>
                  {skill.level}%
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* ================= TOOLS ================= */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}>
            <BuildIcon /> Tools & Platforms
          </Typography>

          <Box className={styles.tools}>
            {tools.map((tool, index) => (
              <Chip
                key={index}
                label={tool}
                className={styles.toolChip}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Skills;
