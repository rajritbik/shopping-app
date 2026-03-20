// import { useDispatch } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./component/Header";
import Product from "./component/Product";
import CarList from "./component/CarList";

function App() {
  // const dispatch = useDispatch();

  return (
    <>
      <div>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Product />}></Route>
            <Route path="/cart" element={<CarList />}></Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
