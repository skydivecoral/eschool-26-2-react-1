function QuoteCard({ quote }) {
  return (
    <blockquote>
      {quote.quote}
      <footer>
        <cite>- {quote.author}</cite>
      </footer>
    </blockquote>
  );
}

export default QuoteCard;
