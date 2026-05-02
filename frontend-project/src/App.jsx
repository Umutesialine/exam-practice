import {BrowserRouter,Routes ,Route} from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';

function App(){
  return(
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/admin' element={<AdminDashboard/>}/>
      
     </Routes>
     </BrowserRouter>
  );
}

export default App;