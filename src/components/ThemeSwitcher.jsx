import React, { useContext } from 'react';

import { ThemeContext } from '../context/ThemeContext';

const ThemeSwitcher = () => {

  const { theme, setTheme } = useContext(ThemeContext);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div style={{ margin: '10px 0' }}>
      <button 
        onClick={toggleTheme}
        style={{
          padding: '8px 16px',
          cursor: 'pointer',
          borderRadius: '4px',
          border: '1px solid #ccc',
          backgroundColor: theme === 'light' ? '#fff' : '#333',
          color: theme === 'light' ? '#333' : '#fff',
          fontWeight: 'bold'
        }}
      >
        Mudar para tema {theme === 'light' ? 'Escuro' : 'Claro'}
      </button>
    </div>
  );
};

export default ThemeSwitcher;
