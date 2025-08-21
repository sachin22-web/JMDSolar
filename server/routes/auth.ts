import { RequestHandler } from "express";

interface LoginRequest {
  email: string;
  password: string;
}

export const handleLogin: RequestHandler = async (req, res) => {
  try {
    const { email, password }: LoginRequest = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    // Check credentials (hardcoded as requested)
    const validEmail = 'msingh63908@gmail.com';
    const validPassword = 'admin1234';

    if (email === validEmail && password === validPassword) {
      // Login successful
      res.json({
        success: true,
        message: 'Login successful',
        user: {
          email: email,
          name: 'Admin User',
          role: 'admin'
        },
        redirectTo: '/admin/dashboard'
      });
    } else {
      // Invalid credentials
      res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed. Please try again.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
