function Greeting({ name, isNameChanged }) {
  if (isNameChanged) {
    return <p>Привет, у тебя поменялось имя, теперь ты {name}!</p>;
  }

  return <p>Привет, {name}!</p>;
}

export default Greeting;
