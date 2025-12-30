import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import ProductList from './components/ProductList'
//import Products from './components/Products'

function App() {

  const products = [
    {id: 1, name: "laptop", price:50000},
    {id: 2, name: "Mobile", price:30000},
    {id: 3, name: "Watch", price:20000},
    {id: 4, name: "Ring", price:60000},
    {id: 5, name: "Clotch", price:5000},
    {id: 6, name: "Car", price:800000},
    {id: 7, name: "Bike", price:90000},
  ];

  return (
    <>
    <h1>My store</h1>
    <ProductList products={products} />
    {/* <Products /> */}
    </>
  )
}

export default App
