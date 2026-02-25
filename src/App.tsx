import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { SignIn } from "./auth/sign-in";

function App() {
  return (
    <>
      <BrowserRouter>
        <Link to="/sign-in">Sign In</Link>
        <Routes>
          <Route path="/sign-in" element={<SignIn />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;
