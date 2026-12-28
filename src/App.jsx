import './App.css';
import Header from './components/Header.jsx';
import Container from './components/Container.jsx';
import BookOrder from './components/BookOrder.jsx';
import CardsControlled from './components/CardsControlled.jsx';
import CardsUncontrolled from './components/CardsUncontrolled.jsx';
import Timer from './components/Timer.jsx';
import Quotes from './components/Quotes.jsx';

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Container />
        <BookOrder />
        <CardsControlled />
        <CardsUncontrolled />
        <Timer />
        <Quotes />
      </main>
    </>
  );
}

export default App;
