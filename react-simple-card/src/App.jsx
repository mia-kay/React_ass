import SimpleCard from './components/SimpleCard';
import './App.css';

function App() {
  return (
    <main className="app-container">
      <SimpleCard
        title="Yosemite Valley at Sunrise"
        description="Golden morning light spills across granite cliffs and pine forests in the heart of Yosemite National Park, creating peaceful reflections along the Merced River."
        imageUrl="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80"
      />
    </main>
  );
}

export default App;
