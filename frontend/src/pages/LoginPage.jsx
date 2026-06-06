import LoginForm from '../components/LoginForm';

/**
 * LoginPage — full-page layout wrapping the LoginForm component.
 */
const LoginPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-page-bg" />
      <LoginForm />
    </div>
  );
};

export default LoginPage;
