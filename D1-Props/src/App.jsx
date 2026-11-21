import About from '../src/About.jsx';
import Contact from './Contact.jsx';

const App = () => {
  return (
    <div>
      <h1>Welcome to my website</h1>
      {About("hello")}
      <Contact />
    </div>
  )
}
export default App;