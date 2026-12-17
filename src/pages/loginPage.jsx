import { useContext } from "react";
import { diaryContext } from "../diaryContextFolder/diaryContextComponent.jsx";
import { useNavigate } from "react-router-dom";
import "./loginPage.css";

function LoginPage() {
  const navigate = useNavigate();
  const { login, setLogin, userName, setUserName, password, setPassword, loginDetails } =
    useContext(diaryContext);

  const handleLogin = (e) => {
    e.preventDefault();
    if (userName === loginDetails.name && password === loginDetails.password) {
      alert("Login Succesful");
      setLogin(true);
      setUserName("");
      setPassword("");
      navigate("/");
    } else {
      alert("Please enter Correct Credentials");
      return;
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-card">
        <div className="login-left-panel">
          <div className="greeting-content">
            <p className="greeting-hello">Hello!</p>
            <h1 className="greeting-title">
              Have a <br />
              <span>GOOD DAY</span>
            </h1>
          </div>

          <span className="deco-dot dot-1"></span>
          <span className="deco-dot dot-2"></span>
          <span className="deco-dot dot-3"></span>
          <div className="deco-lines lines-1"></div>
          <div className="deco-lines lines-2"></div>
          <div className="deco-wave wave-1"></div>
          <div className="deco-wave wave-2"></div>
        </div>

        <div className="login-right-panel">
          <div className="corner-accent"></div>

          <h2 className="login-heading">Login</h2>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="input-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="name"
                value={userName}
                onChange={(e) => {
                  setUserName(e.target.value);
                }}
                placeholder="Username is = user "
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                placeholder="password is = 12345678"
              />
              <a href="#forgot" className="forgot-link">
                forgot password?
              </a>
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

          <p className="signup-text">
            Don't have any account? <a href="#create">Create an account</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;