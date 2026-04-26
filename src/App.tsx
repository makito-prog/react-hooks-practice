import './App.css'
import { TradeProvider } from './contexts/TradeContext'
import TradeForm from './components/TradeForm';
import TradeList from './components/TradeList';
import TradeStats from './components/TradeStats';



function App() {
  return (
    <TradeProvider>
        <TradeForm></TradeForm>
        <TradeStats></TradeStats>
        <TradeList></TradeList>
    </TradeProvider>
  )
}

export default App
