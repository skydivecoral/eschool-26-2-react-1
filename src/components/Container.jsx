import { useState } from 'react';
import Greeting from './Greeting.jsx';
import NameChangeButton from './NameChangeButton.jsx';

const NAMES = ['Аня', 'Борис', 'Вика', 'Глеб', 'Даша', 'Егор', 'Женя', 'Зоя'];

function getRandomName(exceptName) {
  const names = NAMES.filter((name) => name !== exceptName);
  return names[Math.floor(Math.random() * names.length)];
}

function Container() {
  const [name, setName] = useState(() => getRandomName());
  const [isNameChanged, setIsNameChanged] = useState(false);

  const handleNameChange = () => {
    setName(getRandomName(name));
    setIsNameChanged(true);
  };

  return (
    <article>
      <h2>Приветствие</h2>
      <Greeting name={name} isNameChanged={isNameChanged} />
      <NameChangeButton onNameChange={handleNameChange} />
    </article>
  );
}

export default Container;
