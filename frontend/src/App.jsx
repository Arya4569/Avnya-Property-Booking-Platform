import "./App.css";
import {
  BrowserRouter,
  HashRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

const Router =
  import.meta.env.VITE_USE_HASH_ROUTER === "true" ? HashRouter : BrowserRouter;

import PropertyList from "./components/home/PropertyList";
import PropertyListing from "./components/propertyListing/PropertyListing";
import Main from "./components/home/Main";
import Accomodation from "./components/accomodation/Accomodation";
import Login from "./components/user/Login";
import Signup from "./components/user/Signup";
import Profile from "./components/user/Profile";
import EditProfile from "./components/user/EditProfile";
import MyBookings from "./components/myBookings/MyBookings";
import BookingDetails from "./components/myBookings/BookingDetails";
import { Toaster } from "react-hot-toast";
import AccomodationForm from "./components/accomodation/AccomodationForm";
import ForgetPassword from "./components/user/ForgetPassword";
import ResetPassword from "./components/user/ResetPassword";
import UpdatePassword from "./components/user/UpdatePassword";
import Payment from "./components/payment/Payment";
import NotFound from "./components/NotFound";
import AiTripPlanner from "./components/aiTripPlanner/AiTripPlanner";
import WishlistPage from "./components/wishlist/WishlistPage";
import ComparePage from "./components/compare/ComparePage";
import MessagesPage from "./components/chat/MessagesPage";
import AdminDashboard from "./components/admin/AdminDashboard";
import { LanguageProvider } from "./utils/LanguageContext";

import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { userActions } from "./store/User/user-slice";
import { currentUser } from "./store/User/user-action";
import { fetchWishlist } from "./store/Wishlist/wishlist-action";

function App() {
  const dispatch = useDispatch();
  const { errors, user, isAuthenticated } = useSelector((state) => state.user);

  useEffect(() => {
    if (errors) {
      dispatch(userActions.clearErrors());
    }
  }, [errors, dispatch]);

  useEffect(() => {
    dispatch(currentUser());
  }, [dispatch]);

  // Fetch wishlist when user is authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      dispatch(fetchWishlist());
    }
  }, [isAuthenticated, user, dispatch]);

  return (
    <LanguageProvider>
      <div className="App">
        <Toaster position="bottom-center" reverseOrder={false} />
        <Router>
          <Routes>
            <Route path="/" element={<Main />}>
              <Route index element={<PropertyList />} />
              <Route path="propertylist/:id" element={<PropertyListing />} />

              <Route path="compare" element={<ComparePage />} />

              <Route path="login" element={<Login />} />
              <Route path="signup" element={<Signup />} />
              <Route path="profile" element={<Profile />} />
              <Route
                path="editprofile"
                element={user ? <EditProfile /> : <Navigate to="/login" />}
              />

              <Route path="ai-trip-planner" element={<AiTripPlanner />} />

              <Route path="accomodation" element={<Accomodation />} />
              <Route path="accomodationform" element={<AccomodationForm />} />

              <Route path="user/forgotPassword" element={<ForgetPassword />} />
              <Route
                path="user/resetPassword/:token"
                element={<ResetPassword />}
              />
              <Route
                path="user/updatepassword"
                element={user ? <UpdatePassword /> : <Navigate to="/login" />}
              />

              <Route
                path="user/mybookings"
                element={user ? <MyBookings /> : <Navigate to="/login" />}
              />
              <Route
                path="user/mybookings/:bookingId"
                element={user ? <BookingDetails /> : <Navigate to="/login" />}
              />

              <Route
                path="messages"
                element={user ? <MessagesPage /> : <Navigate to="/login" />}
              />

              <Route
                path="wishlist"
                element={user ? <WishlistPage /> : <Navigate to="/login" />}
              />

              <Route
                path="payment/:propertyId"
                element={user ? <Payment /> : <Navigate to="/login" />}
              />

              <Route
                path="admin"
                element={user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/" />}
              />

              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Router>
      </div>
    </LanguageProvider>
  );
}

export default App;
