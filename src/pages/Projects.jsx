import React from 'react';
import { Helmet } from 'react-helmet';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip
} from '@mui/material';

import DescriptionIcon from '@mui/icons-material/Description';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import WebIcon from '@mui/icons-material/Web';

import styles from '../styles/Projects.module.css';

/* Tech stack chips */
const TechStack = ({ tech }) => (
  <Box className={styles.tech}>
    {tech.map((t, i) => (
      <Chip
        key={i}
        label={t}
        size="small"
        style={{ color: 'rgb(66, 201, 255)' }}
      />
    ))}
  </Box>
);

function Projects() {

  const projects = [
    {
      title: "Resume in LaTeX",
      description:
        "Created a professional and well-structured resume using LaTeX to showcase academic and personal achievements clearly.",
      tech: ['LaTeX'],
      icon: <DescriptionIcon className={styles.icon} />,
      color: styles.blue
    },
    {
      title: "Online Grocery Shop Website",
      description:
        "Developed a fully functional online grocery store using HTML and CSS, including product listings, categories, and responsive design.",
      tech: ['HTML', 'CSS'],
      icon: <ShoppingCartIcon className={styles.icon} />,
      color: styles.green
    },
    {
      title: "Portfolio Website",
      description:
        "Built my personal portfolio website using HTML and CSS to showcase my projects, skills, and contact information.",
      tech: ['HTML', 'CSS'],
      icon: <WebIcon className={styles.icon} />,
      color: styles.purple
    }
  ];

  return (
    <>
      {/* ===== SEO META TAGS ===== */}
      <Helmet>
        <title>My Projects | Gayatri Choudhury</title>

        <meta
          name="description"
          content="A collection of projects by Gayatri Choudhury, including resume in LaTeX, online grocery shop website, and portfolio in HTML & CSS."
        />

        <meta
          name="keywords"
          content="Gayatri Choudhury projects, LaTeX resume, online grocery website, portfolio website, HTML, CSS"
        />

        <meta name="author" content="Gayatri Choudhury" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
      <Box className={styles.container}>

        <Typography variant="h3" className={styles.title}>
          My Projects
        </Typography>

        <Typography className={styles.subtitle}>
          Projects I have completed while learning web development and showcasing my skills
        </Typography>

        <Box className={styles.cards}>
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`${styles.card} ${project.color}`}
            >
              <CardContent>
                {project.icon}

                <Typography className={styles.cardTitle}>
                  {project.title}
                </Typography>

                <Typography className={styles.text}>
                  {project.description}
                </Typography>

                <TechStack tech={project.tech} />
              </CardContent>
            </Card>
          ))}
        </Box>

      </Box>
    </>
  );
}

export default Projects;
