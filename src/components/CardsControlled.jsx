import { useRef, useState } from 'react';
import { initialCards } from '../data.js';
import CardList from './CardList.jsx';

function CardsControlled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const search = query.toLowerCase();
  const filteredCards = initialCards.filter(
    (card) =>
      card.title.toLowerCase().includes(search) ||
      card.description.toLowerCase().includes(search),
  );

  const handleClear = () => {
    setQuery('');
    inputRef.current.focus();
  };

  return (
    <article>
      <h2>Карточки (контролируемый инпут)</h2>
      <div role="group">
        <input
          ref={inputRef}
          type="text"
          placeholder="Фильтр"
          value={query}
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

export default CardsControlled;
