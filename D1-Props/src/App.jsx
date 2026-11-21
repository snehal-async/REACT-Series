import About from '../src/About.jsx';
import Contact from './Contact.jsx';

const App = () => {
  return (
    <div>
      <h1>Welcome to my website</h1>
      {About()}
      <Contact width="200" />
    </div>
  )
}
export default App;