import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import User from "./getUser/User.jsx";
// import EditUser from "./getUser/EditUser"; // Uncomment when you create this file

function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<User />} />
          {/* <Route path="/edit/:id" element={<EditUser />} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;