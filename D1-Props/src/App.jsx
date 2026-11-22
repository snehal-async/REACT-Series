import About from '../src/About.jsx';
import Contact from './Contact.jsx';

const App = ({chill}) => {
  // let fn = () => {
  //   console.log("Hello Sheryians !")
  // }
  console.log(chill)
  let greet = "good night !";
  return (
    <div>
      <h1>Welcome to my website</h1>
      <About data = {chill}/>
      <Contact data = {chill}/>
    </div>
  )
}
export default App;