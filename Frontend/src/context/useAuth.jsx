import { useContext } from 'react';
import AuthContext from './AuthContext';

export function useAuth() {
  return useContext(AuthContext);
}

export default useAuth;
// This hook allows you to access the authentication context in your components.