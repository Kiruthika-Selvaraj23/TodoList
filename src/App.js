import './App.css';
import Todo from './components/Todo'
import MyContext from './MyContext';

function App() {
  return (
    <MyContext>
      <Todo />
    </MyContext>
  )
}

export default App;
