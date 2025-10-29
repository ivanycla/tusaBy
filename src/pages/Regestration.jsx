import React, { useState } from "react";
import { registerUser } from "../API/Regestration/ApiRegestration";
import { useNavigate } from "react-router-dom";

const Registration = () => {
  const [inputName, setInputName] = useState("");
  const [inputEmail, setInputEmail] = useState("");
  const [inputPass, setInputPass] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  
  console.log('Current API URL:', process.env.REACT_APP_API_URL);

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const data = {
        name: inputName,
        email: inputEmail,
        password: inputPass,
      };

      const response = await registerUser(data);

      if (response?.token) {
        localStorage.setItem("token", response.token);
        setMessage("✅ Регистрация успешна!");
        
       
        setInputName("");
        setInputEmail("");
        setInputPass("");
        
        
        navigate("/Login")
      } else {
        setMessage("❌ Ошибка: сервер не вернул токен");
      }
    } catch (error) {
      console.log("Ошибка сети", error);
      setMessage(`❌ ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Регистрация</h2>
      <form onSubmit={onSubmit}>
        <input
          type="text"
          onChange={(e) => setInputName(e.target.value)}
          value={inputName}
          placeholder="Введите имя"
          required
          disabled={isLoading}
          style={{ width: '100%', margin: '10px 0', padding: '8px' }}
        />
        <input
          type="email"
          onChange={(e) => setInputEmail(e.target.value)}
          value={inputEmail}
          placeholder="Введите почту"
          required
          disabled={isLoading}
          style={{ width: '100%', margin: '10px 0', padding: '8px' }}
        />
        <input
          type="password"
          onChange={(e) => setInputPass(e.target.value)}
          value={inputPass}
          placeholder="Введите пароль"
          required
          disabled={isLoading}
          style={{ width: '100%', margin: '10px 0', padding: '8px' }}
        />
        <button 
          type="submit"
          disabled={isLoading}
          style={{ 
            width: '100%', 
            padding: '10px', 
            margin: '10px 0',
            backgroundColor: isLoading ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isLoading ? 'not-allowed' : 'pointer'
          }}
        >
          {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
        </button>
      </form>
      {message && (
        <p style={{ 
          color: message.includes('✅') ? 'green' : 'red',
          textAlign: 'center'
        }}>
          {message}
        </p>
      )}
    </div>
  );
};

export default Registration;