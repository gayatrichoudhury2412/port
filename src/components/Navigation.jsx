import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';

import MenuIcon from '@mui/icons-material/Menu';
import { Link, NavLink, useLocation } from 'react-router-dom';

import Logo from '../assets/logo.png';
import styles from '../styles/Navigation.module.css';

function Navigation() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <>
      {/* Top Navbar */}
      <AppBar
        position="sticky"
        className={styles.appBar}
        sx={{ backgroundColor: 'rgb(3, 11, 30)' }}
      >
        <Toolbar className={styles.toolbar}>

          {/* Mobile Menu Icon */}
          <IconButton
            edge="start"
            onClick={toggleDrawer}
            className={styles.menuButton}
            aria-label="menu"
          >
            <MenuIcon />
          </IconButton>

          {/* Logo */}
          <Link to="/" className={styles.logoContainer}>
            <img src={Logo} alt="Logo" className={styles.logoImage} />
            <Typography className={styles.logoText}>
              Gayatri Choudhury
            </Typography>
          </Link>

          {/* Desktop Links */}
          <Box className={styles.navLinks}>
            {menuItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.activeLink : ''}`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </Box>

        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        open={drawerOpen}
        onClose={toggleDrawer}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            backgroundColor: 'rgb(3, 11, 30)',
            width: 260,
          },
        }}
      >
        <Box className={styles.drawerContainer}>

          {/* Drawer Logo */}
          <Box className={styles.drawerLogo}>
            <img src={Logo} alt="Logo" className={styles.drawerLogoImage} />
            <Typography className={styles.drawerLogoText}>
              Gayatri Choudhury
            </Typography>
          </Box>

          {/* Drawer Menu */}
          <List className={styles.drawerNavList}>
            {menuItems.map((item) => (
              <ListItem key={item.name} disablePadding>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  onClick={toggleDrawer}
                  className={`${styles.drawerNavItem} ${
                    location.pathname === item.path ? styles.drawerActive : ''
                  }`}
                >
                  <ListItemText
                    primary={item.name}
                    sx={{ color: '#ffffff' }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

        </Box>
      </Drawer>
    </>
  );
}

export default Navigation;
