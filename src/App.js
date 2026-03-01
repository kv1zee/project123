import logo from './logo.svg';
import './App.css';
import './components/UserRow/UserRow'
import './components/UserTable/UserTable'

function App() {
  const users = [
    { id: 1, name: "Оля", age: 20, city: "Киев" },
    { id: 2, name: "Игорь", age: 30, city: "Одесса" },
    { id: 3, name: "Лена", age: 25, city: "Львов" }
  ];

  const formatAge = (age) => `${age} лет`;

  return <UserTable users={users} formatAge={formatAge} />;
}

export default App;
