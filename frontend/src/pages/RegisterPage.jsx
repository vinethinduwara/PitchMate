import RegisterForm from '../components/RegisterForm';

/**
 * RegisterPage — full-page layout wrapping the RegisterForm component.
 */
const RegisterPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-page-bg" />
      <RegisterForm />
    </div>
  );
};

export default RegisterPage;
