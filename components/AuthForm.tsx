
import React, { useState, useContext } from 'react';
import Input from './common/Input';
import Button from './common/Button';
import { AuthContext } from '../contexts/AuthContext';

interface AuthFormProps {
  mode: 'login' | 'signup';
}

const AuthForm: React.FC<AuthFormProps> = ({ mode }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'signup') {
      if (password !== confirmPassword) {
        setError("Passwords don't match.");
        return;
      }
      if (password.length < 8) {
        setError("Password must be at least 8 characters long.");
        return;
      }
      // Mock signup: In a real app, this would hit an API. Here we just store it.
      localStorage.setItem('securepass_mock_user_email', email);
      // We would hash this password on the server for auth, but the master password itself is never stored.
      // For this mock, we just proceed to login.
      console.log('Signup successful. Please log in.');
    }

    // Mock login: Here, we just use the provided password as the master key.
    // In a real app, you would verify the login credentials with a server.
    // The master password is then used ONLY on the client for encryption.
    login({ email }, password);
  };

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      <Input
        id="email"
        type="email"
        label="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        placeholder="you@example.com"
      />
      <Input
        id="password"
        type="password"
        label="Master Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        placeholder="••••••••"
      />
      {mode === 'signup' && (
        <Input
          id="confirm-password"
          type="password"
          label="Confirm Master Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          placeholder="••••••••"
        />
      )}
      {error && <p className="text-sm text-red-500">{error}</p>}
      <div>
        <Button type="submit" className="w-full">
          {mode === 'login' ? 'Sign In' : 'Sign Up'}
        </Button>
      </div>
    </form>
  );
};

export default AuthForm;
