import About from '../src/About.jsx';
import Contact from './Contact.jsx';

const App = () => {
  // let fn = () => {
  //   console.log("Hello Sheryians !")
  // }

  let greet = "good night !";
  return (
    <div>
      <h1>Welcome to my website</h1>
      <About data = {greet}/>
    </div>
  )
}
export default App;