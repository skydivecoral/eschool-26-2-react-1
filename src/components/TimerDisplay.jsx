function TimerDisplay({ seconds }) {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
  const restSeconds = String(seconds % 60).padStart(2, '0');

  return (
    <p className="timer-display">
      {minutes}:{restSeconds}
    </p>
  );
}

export default TimerDisplay;
