import React, { useContext } from 'react';


const ThemeContext = React.createContext({ theme: 'light', setTheme: () => {} });

// Componente ThemeSwitcher (Instrução 4)
const ThemeSwitcher = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div style={{ margin: '10px 0' }}>
      <button 
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        style={{
          padding: '8px 16px',
          cursor: 'pointer',
          borderRadius: '4px',
          border: '1px solid #ccc',
          backgroundColor: theme === 'light' ? '#fff' : '#333',
          color: theme === 'light' ? '#333' : '#fff'
        }}
      >
        Alternar Tema da Seção (Atual: {theme})
      </button>
    </div>
  );
};

const ContactItem = ({ name }) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div style={{ 
      padding: '10px', 
      margin: '5px 0', 
      borderRadius: '4px',
      backgroundColor: theme === 'light' ? '#f0f0f0' : '#444',
      color: theme === 'light' ? '#000' : '#fff'
    }}>
      {name}
    </div>
  );
};

const ContactsList = ({ contacts }) => {
  return (
    <div>
      {contacts.map((contact) => (
        <ContactItem name={contact.name} key={contact.name} />
      ))}
    </div>
  );
};

export const ContactsSection = ({ contacts, name }) => {
  return (
    <div className="contacts-section" style={{ 
      marginBottom: '20px', 
      padding: '20px', 
      border: '1px solid #ddd', 
      borderRadius: '8px',
      transition: 'all 0.3s ease'
    }}>
      <h2>{name}</h2>

      <ThemeSwitcher />

      <ContactsList contacts={contacts} />
    </div>
  );
};

export default ContactsSection;