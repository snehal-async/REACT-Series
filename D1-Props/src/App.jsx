import About from '../src/About.jsx';
import Contact from './Contact.jsx';

const App = () => {
  let fn = () => {
    console.log("Hello Sheryians !")
  }
  return (
    <div>
      <h1>Welcome to my website</h1>
      <About e="square"
       chacha={fn}/>
    </div>
  )
}
export default App;