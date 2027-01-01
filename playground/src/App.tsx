import { def } from '../../src/styles/define';
import * as th from '../../src/styles/thyrsus';

function App() {

  return (
    <div className={styles.wrapper}>
      Hello World!
    </div>
  )
}

const styles = def({
  wrapper: [
    th.flex(),
  ],
});

export default App
