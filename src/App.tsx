import { Route, Routes } from "react-router";
import AuthenticatedLayout from "./layout/AuthenticatedLayout";
import RootLayout from "./layout/RootLayout";
import UnauthenticatedLayout from "./layout/UnauthenticatedLayout";
import SignIn from "./pages/auth/SignIn";
import SignUp from "./pages/auth/SignUp";
import Home from "./pages/Home";
import MyTrip from "./pages/trip/MyTrip";
import Community from "./pages/community/Community";
import Feed from "./pages/community/Feed";
import Profile from "./pages/community/profile/Profile";
import Posts from "./pages/community/profile/Posts";
import Following from "./pages/community/profile/Following";
import Follower from "./pages/community/profile/Follower";
import Saved from "./pages/community/profile/Saved";
import Shopping from "./pages/shopping/Shopping";
import ProductList from "./pages/shopping/product/ProductList";
import Product from "./pages/shopping/product/Product";
import Education from "./pages/education/Education";
import DeckList from "./pages/education/DeckList";
import MyPage from "./pages/mypage/MyPage";
import UserEdit from "./pages/mypage/UserEdit";
import OrderList from "./pages/mypage/shopping/OrderList";
import ProductInquiryList from "./pages/mypage/shopping/ProductInquiryList";
import ProductReviewList from "./pages/mypage/shopping/ProductReviewList";
import LikedProductReviewList from "./pages/mypage/shopping/LikedProductReviewList";
import TripScrapList from "./pages/mypage/trip/TripScrapList";
import TripReviewList from "./pages/mypage/trip/TripReviewList";
import LikedTripReviewList from "./pages/mypage/trip/LikedTripReviewList";
import PostScrapList from "./pages/mypage/community/PostScrapList";
import LikedPostList from "./pages/mypage/community/LikedPostList";
import DeliveryAddressList from "./pages/mypage/deliveryAddress/DeliveryAddressList";
import DeliveryAddressCreate from "./pages/mypage/deliveryAddress/DeliveryAddressCreate";
import DeliveryAddressEdit from "./pages/mypage/deliveryAddress/DeliveryAddressEdit";
import FindPassword from "./pages/auth/FindPassword";
import FindUsername from "./pages/auth/FindUsername";
import InquiryList from "./pages/inquiry/InquiryList";
import Inquiry from "./pages/inquiry/Inquiry";
import Notice from "./pages/notice/Notice";
import NoticeList from "./pages/notice/NoticeList";

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route element={<Community />}>
          <Route path="/community" element={<Feed />} />
          <Route path="/user/:username" element={<Profile />}>
            <Route index element={<Posts />} />
            <Route path="following" element={<Following />} />
            <Route path="follower" element={<Follower />} />
            <Route path="saved" element={<Saved />} />
          </Route>
        </Route>
        <Route path="/inquiries" element={<InquiryList />} />
        <Route path="/inquiries/:inquiryId" element={<Inquiry />} />
        <Route path="/notices" element={<NoticeList />} />
        <Route path="/notices/:noticeId" element={<Notice />} />
        <Route path="/shopping" element={<Shopping />}>
          <Route index element={<ProductList />} />
          <Route path="products/:productId" element={<Product />} />
        </Route>
        <Route element={<AuthenticatedLayout />}>
          <Route path="/my-trips" element={<MyTrip />} />
          <Route path="/my-page" element={<MyPage />}>
            <Route index element={<UserEdit />} />
            <Route path="/my-page/user/edit" element={<UserEdit />} />
            <Route path="/my-page/shopping/orders" element={<OrderList />} />
            <Route
              path="/my-page/shopping/inquiries"
              element={<ProductInquiryList />}
            />
            <Route
              path="/my-page/shopping/reviews"
              element={<ProductReviewList />}
            />
            <Route
              path="/my-page/shopping/liked-reviews"
              element={<LikedProductReviewList />}
            />
            <Route path="/my-page/trip/scraps" element={<TripScrapList />} />
            <Route path="/my-page/trip/reviews" element={<TripReviewList />} />
            <Route
              path="/my-page/trip/liked-reviews"
              element={<LikedTripReviewList />}
            />
            <Route
              path="/my-page/community/scraps"
              element={<PostScrapList />}
            />
            <Route
              path="/my-page/community/liked-posts"
              element={<LikedPostList />}
            />
            <Route
              path="/my-page/delivery-address"
              element={<DeliveryAddressList />}
            />
            <Route
              path="/my-page/delivery-address/new"
              element={<DeliveryAddressCreate />}
            />
            <Route
              path="/my-page/delivery-address/:deliveryAddressId/edit"
              element={<DeliveryAddressEdit />}
            />
          </Route>
          <Route path="/education" element={<Education />}>
            <Route index element={<DeckList />} />
          </Route>
        </Route>
        <Route element={<UnauthenticatedLayout />}>
          <Route path="/auth/sign-in" element={<SignIn />} />
          <Route path="/auth/sign-up" element={<SignUp />} />
          <Route path="/auth/find-password" element={<FindPassword />} />
          <Route path="/auth/find-username" element={<FindUsername />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
