import { Route, Routes } from 'react-router-dom';
import './App.css'
import Home from './pages/Home';
import Auth from './pages/Auth';
import Checkout from './pages/Checkout';
import Navbar from './components/Navbar';
import AuthProvider from './context/AuthContext'; 

function App() {

  return (
    <AuthProvider> {/** Wrapping everything around the AuthProvider we use this to be able to store the context, which allow us to store the users details in */}
      <div className='app'>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/auth' element={<Auth />} />
          <Route path='/checkout'element={<Checkout />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App
