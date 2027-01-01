import { dionysus , thyrsus as th } from 'dionysus';

function App() {

  return (
    <div className={styles.wrapper}>
      Hello World!
    </div>
  )
}

const styles = dionysus.def({
  wrapper: [
    th.flex(),
  ],
});

export default App
