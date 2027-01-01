import { dionysus , thyrsus as th } from 'dionysus';

function App() {

  return (
    <div className={styles.wrapper}>
      <p>Hello World!</p>
      <p>OMG!</p>
    </div>
  )
}

const styles = dionysus.def({
  wrapper: [
    th.flex(),
  ],
});

export default App
