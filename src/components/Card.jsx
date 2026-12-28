function Card({ title, description, color = 'default', children }) {
  return (
    <div className={`card card-${color}`}>
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  );
}

export default Card;
