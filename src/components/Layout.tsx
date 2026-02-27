import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  CssBaseline,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  IconButton,
} from '@mui/material';
import {
  Dashboard,
  AddCircleOutline,
  History,
  Security,
  LogoutOutlined,
  SettingsOutlined,
  MenuOutlined,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const DRAWER_WIDTH = 220;

const Main = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  height: '100vh',
  overflow: 'hidden',
}));

const AppBarStyled = styled(AppBar)(() => ({
  backgroundColor: '#ffffff',
  color: '#1a1f35',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
  borderBottom: '1px solid #f0f2f5',
}));

const DrawerStyled = styled(Drawer)({
  width: DRAWER_WIDTH,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: DRAWER_WIDTH,
    backgroundColor: '#0d47a1',
    backgroundImage: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
    color: 'white',
    borderRight: 'none',
  },
});

const ContentWrapper = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(2.5),
  marginLeft: theme.spacing(2),
  backgroundColor: '#f8f9fc',
  overflowY: 'auto',
  overflowX: 'hidden',
  
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2),
    marginLeft: 0,
  },
}));

const DrawerHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2.5, 2),
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  borderBottom: '1px solid rgba(255,255,255,0.15)',
  marginBottom: theme.spacing(1),
}));

const StyledListItem = styled(ListItem)(({ theme }) => ({
  '&:hover': {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  '&.active': {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderLeft: '3px solid #64b5f6',
    color: '#ffffff',
  },
  marginBottom: theme.spacing(0.5),
  marginLeft: theme.spacing(0.75),
  marginRight: theme.spacing(0.75),
  borderRadius: '8px',
  transition: 'all 0.2s ease',
}));

const ToolbarStyled = styled(Toolbar)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '8px 24px !important',
  minHeight: '60px !important',
  
  '@media (max-width: 960px)': {
    padding: '8px 16px !important',
  },
}));

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { label: 'Overview', icon: <Dashboard sx={{ fontSize: 20 }} />, path: '/' },
    { label: 'New Analysis', icon: <AddCircleOutline sx={{ fontSize: 20 }} />, path: '/analysis' },
    { label: 'History', icon: <History sx={{ fontSize: 20 }} />, path: '/history' },
    { label: 'Compliance Vault', icon: <Security sx={{ fontSize: 20 }} />, path: '/vault' },
  ];

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setAnchorEl(null);
  };

  const drawerContent = (
    <>
      <DrawerHeader>
        <Box 
          sx={{ 
            width: 40, 
            height: 40, 
            bgcolor: 'rgba(255,255,255,0.25)', 
            borderRadius: '10px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: '#ffffff',
          }}
        >
          <Security sx={{ fontSize: 24 }} />
        </Box>
        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: '15px' }}>
            DrugGuard
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.7, display: 'block', fontSize: '12px' }}>
            AI Detection System
          </Typography>
        </Box>
      </DrawerHeader>

      <Typography 
        variant="overline" 
        sx={{ px: 2, py: 1.5, opacity: 0.5, display: 'block', fontSize: '11px', fontWeight: 600 }}
      >
        Navigation
      </Typography>
      
      <List sx={{ px: 0.75 }}>
        {menuItems.map((item) => (
          <StyledListItem
            key={item.path}
            className={location.pathname === item.path ? 'active' : ''}
            sx={{
              color: location.pathname === item.path ? '#ffffff' : 'rgba(255,255,255,0.8)',
            }}
          >
            <ListItemButton
              onClick={() => {
                navigate(item.path);
                setMobileOpen(false);
              }}
              sx={{
                color: 'inherit',
                borderRadius: '8px',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ 
                  fontSize: '14px', 
                  fontWeight: location.pathname === item.path ? 600 : 500 
                }}
              />
            </ListItemButton>
          </StyledListItem>
        ))}
      </List>

      <Box sx={{ position: 'absolute', bottom: 0, width: '100%', p: 2, borderTop: '1px solid rgba(255,255,255,0.15)' }}>
        <Typography variant="caption" sx={{ opacity: 0.5, display: 'block', fontSize: '11px', fontWeight: 600, mb: 1 }}>
          Status
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: 8, height: 8, bgcolor: '#4caf50', borderRadius: '50%', animation: 'pulse 2s infinite' }} />
          <Typography variant="caption" sx={{ opacity: 0.8, fontSize: '12px' }}>
            All systems active
          </Typography>
        </Box>
      </Box>
    </>
  );

  return (
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <CssBaseline />
      
      {/* Desktop Permanent Drawer */}
      <Box sx={{ display: { xs: 'none', md: 'block' }, width: DRAWER_WIDTH, height: '100vh' }}>
        <DrawerStyled 
          variant="permanent" 
          sx={{ 
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              height: '100%',
            },
          }}
        >
          {drawerContent}
        </DrawerStyled>
      </Box>

      {/* Mobile Temporary Drawer */}
      <DrawerStyled
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{ display: { xs: 'block', md: 'none' } }}
      >
        {drawerContent}
      </DrawerStyled>

      {/* Main Content Area */}
      <Main>
        <AppBarStyled position="sticky">
          <ToolbarStyled>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flex: 1 }}>
              <IconButton
                onClick={() => setMobileOpen(!mobileOpen)}
                sx={{ display: { xs: 'flex', md: 'none' }, color: '#0d47a1' }}
              >
                <MenuOutlined />
              </IconButton>
              <Box>
                <Typography sx={{ fontSize: '18px', fontWeight: 700, color: '#0d47a1' }}>
                  DrugGuard
                </Typography>
                <Typography sx={{ fontSize: '11px', color: '#999', fontWeight: 500 }}>
                  AI-Powered Compliance System
                </Typography>
              </Box>
            </Box>

            <Box 
              onClick={handleProfileClick}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                padding: '8px 12px',
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                  backgroundColor: '#f0f2f5',
                },
              }}
            >
              <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 600, color: '#1a1f35' }}>
                  Dr. Admin
                </Typography>
                <Typography sx={{ fontSize: '12px', color: '#999' }}>
                  Regulatory Division
                </Typography>
              </Box>
              <Avatar
                sx={{
                  bgcolor: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                  width: 40,
                  height: 40,
                  fontWeight: 700,
                  fontSize: '16px',
                }}
              >
                DA
              </Avatar>
            </Box>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleProfileClose}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              PaperProps={{
                sx: {
                  minWidth: 250,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  border: '1px solid #f0f2f5',
                }
              }}
            >
              <MenuItem disabled sx={{ fontSize: '13px', color: '#666' }}>
                <Avatar sx={{ bgcolor: '#0d47a1', width: 32, height: 32, mr: 1.5, fontSize: '12px' }}>
                  DA
                </Avatar>
                <Box>
                  <Typography sx={{ fontWeight: 600, fontSize: '14px' }}>Dr. Admin</Typography>
                  <Typography sx={{ fontSize: '12px', color: '#999' }}>admin@drugguard.io</Typography>
                </Box>
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleProfileClose} sx={{ fontSize: '14px', gap: 1 }}>
                <SettingsOutlined sx={{ fontSize: 18, color: '#0d47a1' }} />
                Settings & Preferences
              </MenuItem>
              <MenuItem onClick={handleProfileClose} sx={{ fontSize: '14px', gap: 1 }}>
                <Dashboard sx={{ fontSize: 18, color: '#0d47a1' }} />
                My Dashboard
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleProfileClose} sx={{ fontSize: '14px', gap: 1, color: '#d32f2f' }}>
                <LogoutOutlined sx={{ fontSize: 18 }} />
                Sign Out
              </MenuItem>
            </Menu>
          </ToolbarStyled>
        </AppBarStyled>

        <ContentWrapper>
          {children}
        </ContentWrapper>
      </Main>
    </Box>
  );
};
