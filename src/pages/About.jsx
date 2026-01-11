import React from 'react';
import { Box, Typography, Card, CardContent, Link } from '@mui/material';
import { Helmet } from 'react-helmet';
import styles from '../styles/About.module.css';

function About() {
  return (
    <>
      {/* ===== SEO META TAGS ===== */}
      <Helmet>
        <title>About Me | Gayatri Choudhury</title>

        <meta
          name="description"
          content="Gayatri Choudhury is a B.Sc IST final-year student and Web Development Intern who enjoys building simple, responsive websites using HTML, CSS, JavaScript, and React."
        />

        <meta
          name="keywords"
          content="Gayatri Choudhury, Web Development Intern, BSc IST Student,Backend Developer, Frontend Developer, React Learner"
        />

        <meta name="author" content="Gayatri Choudhury" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
      <Box id={styles.aboutSection} className={styles.aboutContainer}>

        <Typography id={styles.aboutTitle} variant="h2" className={styles.title}>
          About Me
        </Typography>

        <Typography id={styles.aboutSubtitle} variant="h5" className={styles.subtitle}>
          Web Development Intern & B.Sc IST Student
        </Typography>

        {/* Bio */}
        <Typography className={styles.bio}>
          Hi, I’m Gayatri Choudhury. I’m a final-year B.Sc IST student and currently
          working as a Web Development Intern at AediaX Tech Private Limited. I enjoy
          learning how websites work and love turning simple ideas into clean and
          functional web pages.
        </Typography>

        <Typography className={styles.bio}>
          I completed my schooling from Kendriya Vidyalaya, Jharsuguda. Over time, my
          interest in technology grew, especially in web development. I like exploring
          how design and logic come together to create user-friendly websites.
        </Typography>

        <Typography className={styles.bio}>
          Right now, I am focused on improving my frontend skills and understanding how
          real-world projects are built in a professional environment. I believe in
          learning step by step and getting better with consistent practice.
        </Typography>

        {/* Cards */}
        <Box className={styles.cardContainer}>

          {/* What I Do */}
          <Card className={styles.card}>
            <CardContent>
              <Typography variant="h6" className={styles.cardTitle}>
                What I Do
              </Typography>

              <Typography className={styles.cardText}>
                As a web development intern, I work on frontend tasks such as creating
                layouts, writing clean HTML and CSS, and adding basic interactivity
                using JavaScript and React. I’m still learning, but I enjoy the process
                of building and improving things.
              </Typography>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card className={styles.card}>
            <CardContent>
              <Typography variant="h6" className={styles.cardTitle}>
                Skills I’m Learning
              </Typography>

              <Typography className={styles.cardText}>• HTML & CSS</Typography>
              <Typography className={styles.cardText}>• JavaScript</Typography>
              <Typography className={styles.cardText}>• React (Basics)</Typography>
              <Typography className={styles.cardText}>• Python & Java (Fundamentals)</Typography>
            </CardContent>
          </Card>

          {/* Goals */}
          <Card className={styles.card}>
            <CardContent>
              <Typography variant="h6" className={styles.cardTitle}>
                My Goals
              </Typography>

              <Typography className={styles.cardText}>
                My goal is to become a confident web developer and work on meaningful
                projects that solve real problems. I want to keep learning new
                technologies, gain industry experience, and grow step by step in my
                career.
              </Typography>

              <Typography className={styles.links}>
                <Link href="mailto:gayatrichoudhury24@gmail.com">Email</Link> ·{' '}
                <Link href="https://www.linkedin.com" target="_blank">LinkedIn</Link>
              </Typography>
            </CardContent>
          </Card>

        </Box>
      </Box>
    </>
  );
}

export default About;
