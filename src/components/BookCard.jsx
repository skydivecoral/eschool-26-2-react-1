function BookCard({ book, onChange }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>{book.price} руб.</p>

      <div className="row">
        <button
          type="button"
          disabled={book.qty === 0}
          onClick={() => onChange({ qty: Math.max(0, book.qty - 1) })}
        >
          −
        </button>
        <span>{book.qty}</span>
        <button type="button" onClick={() => onChange({ qty: book.qty + 1 })}>
          +
        </button>
      </div>

      <div className="options">
        <label>
          <input
            type="radio"
            name={`type-${book.id}`}
            checked={book.type === 'paper'}
            onChange={() => onChange({ type: 'paper' })}
          />
          Бумажная
        </label>
        <label>
          <input
            type="radio"
            name={`type-${book.id}`}
            checked={book.type === 'ebook'}
            onChange={() => onChange({ type: 'ebook' })}
          />
          Электронная
        </label>
      </div>

      {book.type === 'paper' && (
        <div className="options">
          <label>
            <input
              type="radio"
              name={`cover-${book.id}`}
              checked={book.cover !== 'hard'}
              onChange={() => onChange({ cover: 'soft' })}
            />
            Мягкая обложка
          </label>
          <label>
            <input
              type="radio"
              name={`cover-${book.id}`}
              checked={book.cover === 'hard'}
              onChange={() => onChange({ cover: 'hard' })}
            />
            Твердая обложка (+200 руб.)
          </label>
        </div>
      )}
    </div>
  );
}

export default BookCard;
