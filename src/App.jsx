import { useState } from 'react'
import { Provider } from "react-redux"
import './App.css'
import CustomerAdd from './components/CustomerAdd'
import CustomerView from './components/CustomerView'
import { Store } from './store/store'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Provider store={Store}>
      <div className='h-[100vh] text-center bg-gray-100'>
        <CustomerAdd />
        <CustomerView />
      </div>
    </Provider>

  )
}

export default App
