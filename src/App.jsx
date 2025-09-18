import './App.css';
import Calendar from './components/Calendar'

const App = () => {

  return (
    <div className="App">
    <h1> 15-Day Itinerary for Japan 🇯🇵</h1>
    <h2> Welcome to Japan, Haley! Check out this calendar to view everything
      you'll do during your stay. 💟</h2>
    <Calendar />
    </div>
  )
}

export default App