import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Link } from 'react-router-dom';
import { Paper, TextField, Button, Typography, Box } from '@mui/material';
import { useUser } from '../context/UserContext';
import catalystLogo from '../assets/catalyst-logo.png';
import backgroundImage from '../assets/back.jpeg';

const validationSchema = Yup.object({
  employeeId: Yup.string()
    .required('Employee ID is required'),
  password: Yup.string()
    .required('Password is required'),
});

export default function LoginScreen() {
  const { login } = useUser();

  const formik = useFormik({
    initialValues: {
      employeeId: '',
      password: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        await login(values.employeeId, values.password);
        // Toast and navigation are handled in UserContext
      } catch (error: any) {
        // Error toast is handled in UserContext
      }
    },
  });

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: '100vh',
        padding: 2,
        backgroundImage: `url(${backgroundImage})`,
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(255, 255, 255, 0)',
          zIndex: 0,
        },
      }}
    >
      <img 
        src={catalystLogo} 
        alt="Catalyst Logo" 
        style={{ 
          width: '200px', 
          marginBottom: '2rem',
          marginTop: '2rem',
          position: 'relative',
          zIndex: 1
        }} 
      />
      <Typography
        sx={{
          color: '#000000ff',
          marginBottom: '1rem',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1
        }}
      >
        PARTNERING FOR SUSTAINABILITY
      </Typography>
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: '100%',
          maxWidth: 400,
          borderRadius: '16px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold' }}>
          Login
        </Typography>
        <form onSubmit={formik.handleSubmit}>
          <TextField
            fullWidth
            id="employeeId"
            name="employeeId"
            label="Employee ID"
            value={formik.values.employeeId}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.employeeId && Boolean(formik.errors.employeeId)}
            helperText={formik.touched.employeeId && formik.errors.employeeId}
            margin="normal"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
              }
            }}
          />
          <TextField
            fullWidth
            id="password"
            name="password"
            label="Password"
            type="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
            margin="normal"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
              }
            }}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              mb: 2,
              bgcolor: '#FF6B00',
              borderRadius: '8px',
              padding: '12px',
              '&:hover': {
                bgcolor: '#FF8533',
              },
            }}
          >
            Login
          </Button>
          <Button
            fullWidth
            variant="contained"
            component={Link}
            to="/admin"
            sx={{
              bgcolor: '#6C63FF',
              borderRadius: '8px',
              padding: '12px',
              '&:hover': {
                bgcolor: '#5A52CC',
              },
            }}
          >
            Admin
          </Button>
        </form>
        <Box sx={{ textAlign: 'center', mt: 3 }}>
          <Typography variant="body1" sx={{ color: '#010101f0' }}>
            Don't have an account?{' '}
            <Link 
              to="/signup" 
              style={{ 
                textDecoration: 'none', 
                color: '#FF6B00',
                fontWeight: 'bold'
              }}
            >
              Sign Up
            </Link>
          </Typography>
          <Typography variant="body1" sx={{ mt: 1, color: '#666' }}>
            <Link 
              to="/forgot-password" 
              style={{ 
                textDecoration: 'none', 
                color: '#FF6B00',
                fontWeight: 'bold'
              }}
            >
              Forgot Password?
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
