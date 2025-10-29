
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:9090";

export const registerUser = async (userData) => {
  try {
    
    
    const response = await fetch(`http://localhost:9090/api/auth/register/user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error(`Ошибка: ${response.status}`);
    }

    const data = await response.json();
   
    return data;
  } catch (error) {
    console.error('Registration API error:', error);
    throw new Error(error.message || 'Network error during registration');
  }
};

export const loginUser = async (email, password) => {
  try {
    const response = await fetch(`http://localhost:9090/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error(`Ошибка: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Login API error:', error);
    throw new Error(error.message || 'Network error during login');
  }
};