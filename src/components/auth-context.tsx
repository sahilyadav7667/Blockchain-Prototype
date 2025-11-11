import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'government' | 'citizen' | 'ngo' | 'investor';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  organization?: string;
  walletAddress?: string;
  verified: boolean;
  joinedDate: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: Omit<User, 'id' | 'joinedDate' | 'verified'> & { password: string }) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data for demonstration
const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    email: 'admin@kerala.gov.in',
    password: 'admin123',
    name: 'Rajesh Kumar',
    role: 'government',
    organization: 'Kerala Coastal Development Authority',
    walletAddress: '0x1234567890abcdef',
    verified: true,
    joinedDate: '2024-01-15'
  },
  {
    id: '2',
    email: 'john@greenfuture.org',
    password: 'ngo123',
    name: 'John Smith',
    role: 'ngo',
    organization: 'Green Future Foundation',
    walletAddress: '0xabcdef1234567890',
    verified: true,
    joinedDate: '2024-02-10'
  },
  {
    id: '3',
    email: 'citizen@example.com',
    password: 'citizen123',
    name: 'Priya Sharma',
    role: 'citizen',
    walletAddress: '0x9876543210fedcba',
    verified: false,
    joinedDate: '2024-03-05'
  },
  {
    id: '4',
    email: 'investor@carbonfund.com',
    password: 'invest123',
    name: 'Michael Chen',
    role: 'investor',
    organization: 'Carbon Investment Fund',
    walletAddress: '0xfedcba0987654321',
    verified: true,
    joinedDate: '2024-01-20'
  }
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('coastalchain_user', JSON.stringify(userWithoutPassword));
      return true;
    }
    return false;
  };

  const signup = async (userData: Omit<User, 'id' | 'joinedDate' | 'verified'> & { password: string }): Promise<boolean> => {
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === userData.email);
    if (existingUser) {
      return false;
    }

    const newUser: User = {
      id: Date.now().toString(),
      email: userData.email,
      name: userData.name,
      role: userData.role,
      organization: userData.organization,
      walletAddress: userData.walletAddress,
      verified: false,
      joinedDate: new Date().toISOString().split('T')[0]
    };

    // Add to mock users (in real app, this would be sent to backend)
    mockUsers.push({ ...newUser, password: userData.password });
    setUser(newUser);
    localStorage.setItem('coastalchain_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('coastalchain_user');
    console.log('User logged out successfully'); // Debug log
  };

  // Initialize user from localStorage on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('coastalchain_user');
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        console.log('User loaded from localStorage:', parsedUser); // Debug log
      }
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
      localStorage.removeItem('coastalchain_user'); // Clear corrupted data
    }
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      login,
      signup,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}