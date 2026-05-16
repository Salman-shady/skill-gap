import { useForm } from 'react-hook-form';
import styles from './Auth.module.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: 'onBlur',
    reValidateMode: 'onBlur',
  });

  const onSubmit = async (data) => {
  try {
    const response = await axios.post('http://localhost:3001/api/auth/login', data, {
      withCredentials: true, // to send and receive cookies
    });


    if (response.status === 200) {
      alert('Login successful!');
      const {accessToken} =response.data;
      if(accessToken){
        localStorage.setItem("accessToken",accessToken)
      }else{
        console.log("Token Not Received");
        
      }
      // No localStorage usage anymore

      // Navigate to dashboard or protected route
      navigate('/userDetails'); // adjust the route as per your app
    }
  } catch (error) {
    console.error('Login error:', error);
    if (error.response) {
      alert(error.response.data.message || 'Login failed');
    } else {
      alert('An unexpected error occurred. Please try again.');
    }
  }
};


  return (
    <div className={styles.authContainer}>
      <form className={styles.authForm} onSubmit={handleSubmit(onSubmit)}>
        <h2 className={styles.authTitle}>Sign In</h2>
        <p style={{textAlign: 'center', color: 'var(--text-dim)', marginBottom: '2rem', fontSize: '0.9rem'}}>Enter your credentials to access your dashboard</p>

        <div className={styles.inputGroup}>
          <label htmlFor="email" className={styles.label}>Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="name@example.com"
            className={styles.input}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Invalid email address',
              },
            })}
          />
          {errors.email && <div className={styles.error}>{errors.email.message}</div>}
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="password" className={styles.label}>Password</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            className={styles.input}
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
          />
          {errors.password && <div className={styles.error}>{errors.password.message}</div>}
        </div>

        <button type="submit" className={styles.submitButton}>
          Login to Dashboard
        </button>

        <p className={styles.toggleText}>
          New to Skill Gap?{' '}
          <Link to="/register" className={styles.toggleLink}>Create an Account</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
