import { useRef, useState } from 'react';
import { initialCards } from '../data.js';
import CardList from './CardList.jsx';

function CardsUncontrolled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const search = query.toLowerCase();
  const filteredCards = initialCards.filter(
    (card) =>
      card.title.toLowerCase().includes(search) ||
      card.description.toLowerCase().includes(search),
  );

  const handleClear = () => {
    inputRef.current.value = '';
    setQuery('');
    inputRef.current.focus();
  };

  return (
    <article>
      <h2>Карточки (неконтролируемый инпут)</h2>
      <div role="group">
        <input
          ref={inputRef}
          type="text"
          placeholder="Фильтр"
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="button" onClick={handleClear}>
          Очистить
        </button>
      </div>
      <CardList cards={filteredCards} />
    </article>
  );
}

export default CardsUncontrolled;
