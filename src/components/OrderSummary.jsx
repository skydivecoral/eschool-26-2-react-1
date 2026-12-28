function OrderSummary({ booksCount, total }) {
  return (
    <div className="summary">
      <p>Книг в заказе: {booksCount}</p>
      <p>Итого: {total} руб.</p>
    </div>
  );
}

export default OrderSummary;
