import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import Player from './components/Player';

function App() {
  return (
    <>
      <div style={{ display: 'flex', flex: 1, padding: 8, minHeight: 0 }}>
        <Sidebar />
        <MainContent />
      </div>
      <Player />
    </>
  );
}

export default App;
