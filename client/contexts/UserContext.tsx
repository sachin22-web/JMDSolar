import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserDetails {
  name: string;
  email: string;
  phone: string;
  location: string;
  interest: string;
  projectType: string;
  message: string;
}

interface UserContextType {
  userDetails: UserDetails | null;
  setUserDetails: (details: UserDetails) => void;
  hasFilledForm: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: React.ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [userDetails, setUserDetailsState] = useState<UserDetails | null>(null);
  const [hasFilledForm, setHasFilledForm] = useState(false);

  useEffect(() => {
    // Load user details from localStorage on app start
    const savedDetails = localStorage.getItem('jmd-user-details');
    if (savedDetails) {
      try {
        const details = JSON.parse(savedDetails);
        setUserDetailsState(details);
        setHasFilledForm(true);
      } catch (error) {
        console.error('Error parsing user details from localStorage:', error);
      }
    }
  }, []);

  const setUserDetails = (details: UserDetails) => {
    setUserDetailsState(details);
    setHasFilledForm(true);
    localStorage.setItem('jmd-user-details', JSON.stringify(details));
  };

  return (
    <UserContext.Provider value={{ userDetails, setUserDetails, hasFilledForm }}>
      {children}
    </UserContext.Provider>
  );
};
