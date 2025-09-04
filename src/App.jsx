import Balance from "./components/Balance"
import Details from "./components/Details"
import Foot from "./components/Foot";
import Footer from "./components/Footer";
import History from "./components/History"
import Transactions from "./components/Transactions"
import { TransactionProvider } from '/src/store/TransactionStore.jsx';


function App() {

  return (
    <TransactionProvider>
      <Footer/>
    <div className="flex justify-center min-h-[90vh] h-fit py-10 bg-neutral-100 items-center overflow-hidden" >
        <div className="w-[400px] max-lg:w-10/12 h-fit">
          <Balance />
          <Details />
          <History />
          <Transactions/>
        </div>
        </div>
  
        <Foot/>
    </TransactionProvider>
    
  )
}

export default App
