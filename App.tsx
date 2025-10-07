import React, { useState, useMemo, useCallback, useEffect } from 'react';
import Vault from './components/Vault';
import AuthForm from './components/AuthForm';
import { AuthContext, AuthState } from './contexts/AuthContext';
import { User } from './types';
import { ThemeProvider } from './contexts/ThemeContext';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [masterPassword, setMasterPassword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [view, setView] = useState<'login' | 'signup'>('login');

  useEffect(() => {
    // Simulate checking for a logged-in user session
    const storedUser = sessionStorage.getItem('securepass_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      const storedPass = sessionStorage.getItem('securepass_master');
      if (storedPass) {
        setMasterPassword(storedPass);
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback((loggedInUser: User, pass: string) => {
    setUser(loggedInUser);
    setMasterPassword(pass);
    sessionStorage.setItem('securepass_user', JSON.stringify(loggedInUser));
    sessionStorage.setItem('securepass_master', pass);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setMasterPassword('');
    sessionStorage.removeItem('securepass_user');
    sessionStorage.removeItem('securepass_master');
    setView('login');
  }, []);
  
  const authContextValue = useMemo<AuthState>(() => ({
    user,
    masterPassword,
    login,
    logout,
  }), [user, masterPassword, login, logout]);

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen bg-light-bg dark:bg-dark-bg">Loading...</div>;
  }
  
  return (
    <ThemeProvider>
      <AuthContext.Provider value={authContextValue}>
        <div className="min-h-screen bg-light-bg text-light-text dark:bg-dark-bg dark:text-dark-text">
          {user ? (
            <Vault />
          ) : (
            <div className="flex items-center justify-center min-h-screen">
              <div className="w-full max-w-md p-8 space-y-8 bg-light-secondary dark:bg-dark-secondary rounded-lg shadow-lg">
                {view === 'login' ? (
                  <div>
                    <h2 className="text-3xl font-extrabold text-center text-primary">Sign in to your Vault</h2>
                    <AuthForm mode="login" />
                    <p className="mt-4 text-sm text-center">
                      Don't have an account?{' '}
                      <button onClick={() => setView('signup')} className="font-medium text-primary hover:underline">
                        Sign up
                      </button>
                    </p>
                  </div>
                ) : (
                  <div>
                    <h2 className="text-3xl font-extrabold text-center text-primary">Create a New Vault</h2>
                    <AuthForm mode="signup" />
                    <p className="mt-4 text-sm text-center">
                      Already have an account?{' '}
                      <button onClick={() => setView('login')} className="font-medium text-primary hover:underline">
                        Sign in
                      </button>
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </AuthContext.Provider>
    </ThemeProvider>
  );
};

export default App;