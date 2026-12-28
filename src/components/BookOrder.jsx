import { useState } from 'react';
import { pickupPoints } from '../data.js';
import BookCard from './BookCard.jsx';
import DeliveryOptions from './DeliveryOptions.jsx';
import GiftSection from './GiftSection.jsx';
import OrderSummary from './OrderSummary.jsx';

const HARD_COVER_PRICE = 200;
const GIFT_WRAP_PRICE = 100;

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

const initialOrder = {
  books: initialBooks,
  delivery: {
    method: 'pickup',
    point: pickupPoints[0],
    address: '',
    giftWrap: false,
  },
  isGift: false,
  giftNote: '',
  sent: false,
};

function BookOrder() {
  const [order, setOrder] = useState(initialOrder);

  const updateOrder = (patch) => {
    setOrder((prev) => ({ ...prev, ...patch, sent: false }));
  };

  const updateBook = (id, patch) => {
    setOrder((prev) => ({
      ...prev,
      books: prev.books.map((book) => (book.id === id ? { ...book, ...patch } : book)),
      sent: false,
    }));
  };

  const updateDelivery = (patch) => {
    setOrder((prev) => ({
      ...prev,
      delivery: { ...prev.delivery, ...patch },
      sent: false,
    }));
  };

  let booksCount = 0;
  let total = 0;
  for (const book of order.books) {
    const coverPrice = book.type === 'paper' && book.cover === 'hard' ? HARD_COVER_PRICE : 0;
    booksCount += book.qty;
    total += book.qty * (book.price + coverPrice);
  }
  if (order.delivery.method === 'courier' && order.delivery.giftWrap) {
    total += GIFT_WRAP_PRICE;
  }

  return (
    <article>
      <h2>Заказ книг</h2>

      <div className="books">
        {order.books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onChange={(patch) => updateBook(book.id, patch)}
          />
        ))}
      </div>

      <DeliveryOptions delivery={order.delivery} onChange={updateDelivery} />
      <GiftSection isGift={order.isGift} giftNote={order.giftNote} onChange={updateOrder} />
      <OrderSummary booksCount={booksCount} total={total} />

      <div className="row">
        <button
          type="button"
          disabled={booksCount === 0}
          onClick={() => setOrder((prev) => ({ ...prev, sent: true }))}
        >
          Оформить заказ
        </button>
        <button type="button" onClick={() => setOrder(initialOrder)}>
          Сбросить
        </button>
      </div>

      {order.sent && <pre>{JSON.stringify(order, null, 2)}</pre>}
    </article>
  );
}

export default BookOrder;
