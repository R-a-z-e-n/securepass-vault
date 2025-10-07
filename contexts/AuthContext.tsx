
import { createContext } from 'react';
import { User } from '../types';

export interface AuthState {
  user: User | null;
  masterPassword: string;
  login: (user: User, pass: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthState>({
  user: null,
  masterPassword: '',
  login: () => {},
  logout: () => {},
});
