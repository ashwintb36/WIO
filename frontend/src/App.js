import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

// Layouts & Home Components
import HomeLayout from './components/home/HomeLayout';
import Login from './components/home/Login';
import Register from './components/home/Registration'; 
import AdminLayout from './components/admin/AdminLayout';
import UserLayout from './components/user/UserLayout';

// Admin Pages
import AdminDashboard from './components/admin/AdminDashboard';
import Clothing from './components/admin/Clothing';
import Booking from './components/admin/Booking';
import EditClothing from './components/admin/EditClothing';
import ViewUsers from './components/admin/ViewUsers';

// User Pages
import UserDashboard from './components/user/Userdashboard';
import Inventory from './components/user/Inventory';
import BookingModal from './components/user/BookingModal';
import MyBookings from './components/user/MyBookings';


// Static Pages
import Services from './pages/Services';
import Contact from './pages/Contact';
import About from './pages/About';
import Collections from './pages/Collections';


function App() {
return (
<div>
<Router>
 <Routes>
 {/* Public Routes */}
<Route path="/" element={<HomeLayout />} />
 <Route path="/login" element={<Login />} />
 <Route path="/register" element={<Register />} />
 <Route path='/services' element={<Services />} />
 <Route path='/collections' element={<Collections />} />
 <Route path='/contact' element={<Contact />} />
 <Route path='/about' element={<About />} />

{/* Admin Routes (Nested) */}
<Route path="/admin" element={<AdminLayout />}>
 <Route index element={<AdminDashboard />} />
 <Route path="clothing" element={<Clothing />} />
 <Route path="booking" element={<Booking />} />
 <Route path="viewusers" element={<ViewUsers />} />
<Route path="editcloth" element={<EditClothing />} />
</Route>

{/* User Routes (Nested) */}
<Route path="/user" element={<UserLayout />}>
<Route index element={<UserDashboard />} />
<Route path="inventory" element={<Inventory />} />
<Route path="bookingmodal" element={<BookingModal />} />
<Route path="mybookings" element={<MyBookings />} />
</Route>
 </Routes>
</Router>
</div>
);
}

export default App;


