import Layout from './Component/Layout';
import Login from './Features/auth/components/Login';
import Register from './Features/auth/components/Register';
import './App.css';
import Picture from './Features/Pictures/components/Picture';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import OnePicture from './Features/Pictures/components/OnePicture';
import UpdatePrice from './Features/Pictures/components/UpdatePicture';
import GetBasket from './Features/basket/components/GetBasket';
import AddPicture from './Features/Pictures/components/AddPicture'
import HomePage from './Component/HomePage';


function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
              <Route path='/' element={<Layout></Layout>}>
              <Route index path='/' element={<HomePage></HomePage>}></Route>
              <Route path='/picture' element={<Picture></Picture>}></Route>
              <Route path='/GetBasket' element={<GetBasket></GetBasket>}></Route>
              <Route path='/login' element={<Login></Login>}></Route>
              <Route path='/register' element={<Register></Register>}></Route>
              <Route path='/OnePicture/:id' element={<OnePicture></OnePicture>}></Route>
              <Route path='/UpdatePrice' element={<UpdatePrice></UpdatePrice>}></Route>
              <Route path='/AddPicture' element={<AddPicture></AddPicture>}></Route>

            </Route>
        </Routes>
      </Router>
    </div>
  );
}
export default App;
