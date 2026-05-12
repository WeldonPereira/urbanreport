import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { UserProvider } from "./context/UserContext";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Container from "./components/layout/Container";
import Message from "./components/layout/Message";

import Home from "./components/pages/Home";
import Login from "./components/pages/Auth/Login";
import Register from "./components/pages/Auth/Register";
import Profile from "./components/pages/User/Profile";

import MyIssues from "./components/pages/Isuue/MyIssues"
import EditIssue from "./components/pages/Isuue/EditIssue"
import IssueDetails from "./components/pages/Isuue/IssueDetails"
import AddIssue from "./components/pages/Isuue/AddIssue"
import MySupportedIssues from "./components/pages/Isuue/MySupportedIssues"

const App = () => {
  return (
    <Router>
      <UserProvider>
        <div className="flex flex-col min-h-screen bg-gray-50 selection:bg-brand-blue selection:text-white">
          <Navbar />
          <Message />

          <Container>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/issue/:id" element={<IssueDetails />} />

              <Route path="/user/profile" element={<Profile />} />

              <Route path="/issue/myissues" element={<MyIssues />} />
              <Route path="/issue/add" element={<AddIssue />} />
              <Route path="/issue/edit/:id" element={<EditIssue />} />

              <Route path="/issue/supported" element={<MySupportedIssues />} />
            </Routes>
          </Container>

          <Footer />
        </div>
      </UserProvider>
    </Router>
  );
};

export default App;
