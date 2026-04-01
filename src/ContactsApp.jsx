import './App.css';
import React, { useContext } from 'react';
import { ContactsSection } from './components/ContactsSection';
import { ThemeContext } from "./context/ThemeContext";
import ThemeSwitcher from './components/ThemeSwitcher'; 

const family = [
  { name: 'Finn the Human' },
  { name: 'Jake the Dog' }
];

const friends = [
  { name: 'Marceline' },
  { name: 'Princess Bubblegum' }
];

const App = () => {

  const { theme } = useContext(ThemeContext);

  return (

    <div className={`App theme-${theme}`}>
      <h1>Minha Lista de Contatos</h1>

      <ThemeSwitcher />

      <div className="sections-container">
        <ContactsSection name="Família" contacts={family} />
        <ContactsSection name="Amigos" contacts={friends} />
      </div>
    </div>
  );
};

export default App;