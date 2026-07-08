
import './App.css'
import { FindDoctor } from './components/findDoctor'
// import { ChatBot } from './components/chatbot'
import { BookOppointment } from './components/bookOppointment'
import { Provider } from 'react-redux'
import { store } from './components/store/store'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  return (
    <Provider store={store}>
      <BrowserRouter>
      <div className='max-w-md mx-auto h-screen'>
        <Routes>
          <Route path="/" element={<FindDoctor />} />
          <Route path="/booking/:doctorId" element={<BookOppointment/>}/>

          {/* <FindDoctor/> */}
          {/* <BookOppointment /> */}
         
        </Routes>
        </div>
 {/* <ChatBot/> */}

      </BrowserRouter>
    </Provider>
  )
}

export default App
