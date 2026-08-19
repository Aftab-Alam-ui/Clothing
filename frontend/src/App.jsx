import {BrowserRouter,Route,Routes} from 'react-router-dom'
import UserLayout from './components/Layout/UserLayout'
import Home from './pages/Home'
import { Toaster } from 'sonner'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import CollectionPage from './pages/CollectionPage'
import ProductDetails from './components/Products/ProductDetails'
import Checkout from './components/Cart/Checkout'
import OrderConfirmPage from './pages/OrderConfirmPage'
import OrderDetailsPage from './pages/OrderDetailsPage'
import MyOrderPage from './pages/MyOrderPage'
import AdminLayout from './components/Admin/AdminLayout'
import AdminHomepage from './pages/AdminHomepage'
import UserMangement from './components/Admin/UserMangement'
import ProductMangement from './components/Admin/ProductMangement'
import EditProductPage from './components/Admin/EditProductPage'
import OrderMangement from './components/Admin/OrderMangement'

import {Provider} from "react-redux";
import store from './redux/store'
import NewArrivalsPage from './pages/NewArrivalsPage'

function App() {

  return (
    <Provider store={store}>
    <BrowserRouter>
    <Toaster className='top-right'/>
    <Routes>
      <Route path='/' element={<UserLayout/>}>
        <Route index element={<Home/>}/>
        <Route path='login' element={<Login/>}/>
        <Route path='register' element={<Register/>}/>
        <Route path='profile' element={<Profile/>}/>
        <Route path='collection/:collection' element={<CollectionPage/>}/>
        <Route path='collections/new-arrivals' element={<NewArrivalsPage/>}/>
        <Route path='product/:id' element={<ProductDetails/>}/>
        <Route path='checkout' element={<Checkout/>}/>
        <Route path='order-confirmation' element={<OrderConfirmPage/>}/>
        <Route path='order/:id' element={<OrderDetailsPage/>}/>
        <Route path='my-orders' element={<MyOrderPage/>}/>
      </Route>
      <Route path='/admin' element={<AdminLayout/>}>
        <Route index element={<AdminHomepage/>}/>
        <Route path='users' element={<UserMangement/>}/>
        <Route path='products' element={<ProductMangement/>}/>
        <Route path='products/:id/edit' element={<EditProductPage/>}/>
        <Route path='orders' element={<OrderMangement/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
    </Provider>
  )
}

export default App
