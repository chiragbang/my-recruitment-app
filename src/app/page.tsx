import RegistrationForm from '../components/RegistrationForm';
import LoginForm from '../components/LoginForm';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-3xl mb-8">Recruitment Platform</h1>
      <div className="flex gap-8">
        <RegistrationForm />
        <LoginForm />
      </div>
    </main>
  );
}