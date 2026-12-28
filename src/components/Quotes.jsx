import { useEffect, useState } from 'react';
import QuoteCard from './QuoteCard.jsx';
import CategorySelect from './CategorySelect.jsx';

function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    let url = '/api/randomquotes';
    if (requestId === 0 && category === '') {
      url = '/api/quoteoftheday';
    } else if (category !== '') {
      url = `/api/randomquotes?categories=${category}`;
    }

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Сервер ответил с кодом ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (data.length === 0) {
          throw new Error('Цитата не найдена');
        }
        setQuote(data[0]);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message);
        setStatus('error');
      });

    return () => controller.abort();
  }, [category, requestId]);

  const handleCategoryChange = (value) => {
    setCategory(value);
    setStatus('loading');
  };

  const handleRandomClick = () => {
    setCategory('');
    setRequestId((id) => id + 1);
    setStatus('loading');
  };

  return (
    <article>
      <h2>Цитаты</h2>

      <div className="row">
        <button type="button" onClick={handleRandomClick}>
          Получить случайную цитату
        </button>
        <CategorySelect value={category} onChange={handleCategoryChange} />
      </div>

      {status === 'loading' && <p>Загрузка...</p>}
      {status === 'error' && (
        <div>
          <p className="error">Ошибка: {error}</p>
          <button type="button" onClick={handleRandomClick}>
            Повторить
          </button>
        </div>
      )}
      {status === 'success' && <QuoteCard quote={quote} />}
    </article>
  );
}

export default Quotes;
