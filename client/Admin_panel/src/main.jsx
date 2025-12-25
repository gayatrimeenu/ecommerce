import { createRoot } from 'react-dom/client'
import 'react-responsive-pagination/themes/classic-light-dark.css';
import './index.css'
import Deshboard from './common/Deshboard.jsx'
import { BrowserRouter, Route } from 'react-router'
import { Routes } from 'react-router'
import RightTop from './common/RightTop.jsx'
import User from './pages/User.jsx'
import Content from './pages/Content.jsx'
import Left from './pages/Left.jsx'
import Contact from './pages/Contact.jsx'
import Newsletter from './pages/Newsletter.jsx'
import Color from './pages/Color.jsx'
import ViewColor from './pages/ViewColor.jsx'
import AddMeterial from './pages/AddMeterial.jsx'
import AddCategory from './pages/AddCategory.jsx'
import ViewCategory from './pages/ViewCategory.jsx'
import AddSubCategory from './pages/AddSubCategory.jsx'
import ViewSubCategory from './pages/ViewSubCategory.jsx'
import AddSubSubCategory from './pages/AddSubSubCategory.jsx'
import ViewSubSubcategory from './pages/ViewSubSubcategory.jsx'
import AddProduct from './pages/AddProduct.jsx'
import ViewProduct from './pages/ViewProduct.jsx'
import AddWhy from './pages/AddWhy.jsx'
import ViewWhy from './pages/ViewWhy.jsx'
import Order from './pages/Order.jsx'
import AddSlider from './pages/AddSlider.jsx'
import ViewSlider from './pages/ViewSlider.jsx'
import ViewCountry from './pages/ViewCountry.jsx'
import AddCountry from './pages/AddCountry.jsx'
import AddTestimonial from './pages/AddTestimonial.jsx'
import ViewTestimonial from './pages/ViewTestimonial.jsx'
import AddFaq from './pages/AddFaq.jsx'
import ViewFaq from './pages/ViewFaq.jsx'
import ViewMeterial from './pages/ViewMeterial.jsx'
import Login from './pages/Login.jsx';
import ForgotPassword from './pages/ForgotpPassword.jsx';
import Profile from './pages/Proflie.jsx';
import MainContext from './Context/MainContext.jsx';
import CompanyProfile from './pages/CompanyProfile.jsx';


createRoot(document.getElementById('root')).render
  (

    <MainContext>
      <BrowserRouter>
        <Routes>

          <Route path='/' element={<Login />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path="/deshboard" element={<Deshboard />} />
          <Route path="/left" element={<Left />} />
          <Route path="/right-top" element={<RightTop />} />
          <Route path="/user" element={<User />} />
          <Route path="/content" element={<Content />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/newsletter" element={<Newsletter />} />


          {/* color param */}
          <Route path="/color" element={<Color />} />
          <Route path="/editcolor/:id?" element={<Color />} />
          <Route path="/viewcolor" element={<ViewColor />} />



          {/* material params */}
          <Route path="/addmeterial" element={<AddMeterial />} />
          <Route path="/editmeterial/:id?" element={<AddMeterial />} />
          <Route path="/viewmeterial" element={<ViewMeterial />} />

          <Route path="/addcategory" element={<AddCategory />} />
          <Route path="/editcategory/:id?" element={<AddCategory />} />
          <Route path="/viewcategory" element={<ViewCategory />} />

          <Route path="/addsubcategory" element={<AddSubCategory />} />
          <Route path="/editsubcategory/:id?" element={<AddSubCategory />} />
          <Route path="/viewsubcategory" element={<ViewSubCategory />} />

          <Route path="/addsubsubcategory" element={<AddSubSubCategory />} />
          <Route path="/viewsubsubcategory" element={<ViewSubSubcategory />} />
          <Route path="/addproduct" element={<AddProduct />} />
          <Route path="/viewproduct" element={<ViewProduct />} />

          <Route path="/addwhy" element={<AddWhy />} />
          <Route path="/editwhy/:id?" element={<AddWhy />} />
          <Route path="/viewwhy" element={<ViewWhy />} />

          <Route path="/order" element={<Order />} />

          <Route path="/addslider" element={<AddSlider />} />
          <Route path="/viewslider" element={<ViewSlider />} />

          <Route path="/addcountry" element={<AddCountry />} />
          <Route path="/viewcountry" element={<ViewCountry />} />

          <Route path="/addtestimonial" element={<AddTestimonial />} />
          <Route path="/viewtestimonial" element={<ViewTestimonial />} />

          <Route path="/addfaq" element={<AddFaq />} />
          <Route path="/viewfaq" element={<ViewFaq />} />

          <Route path="/profile" element={<Profile />} />
          <Route path="/company-profile" element={<CompanyProfile />} />
        </Routes>

      </BrowserRouter>
    </MainContext>
  )
