import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";


const ContactItem = ({ name }) => {

  const { theme } = useContext(ThemeContext);

  return (
    <div className={"theme-" + theme}>
      <p>Nome: {name}</p>
      <p>Tema atual: {theme}</p>
    </div>
  );
};

export default ContactItem;