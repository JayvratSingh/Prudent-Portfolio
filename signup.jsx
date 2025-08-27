import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';

// 1. Main App Component with Router Setup (No changes needed here)
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/homepage" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        {/* Default route redirects to login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

// 2. SignUp Component (Corrected)
export function SignUp() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();


  function handleSignUp(e) {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!fullName || !email || !password || !confirmPassword) {
      setError('All fields are required.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!termsAccepted) {
      setError('You must agree to the Terms & Conditions.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.find(user => user.email === email);

    if (userExists) {
      setError('An account with this email already exists.');
      return;
    }
    
    const newUser = { fullName, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    setMessage('Account created successfully! Redirecting to login...');
    setTimeout(() => navigate('/login'), 2000);
  }

  return ( 
    // FIX: Changed class to className
    <div className="signup-container">
        <div className="signup-card">
            <h2>Create Account</h2>
            
            {/* FIX: Display error and success messages */}
            {error && <p className="error">{error}</p>}
            {message && <p className="success">{message}</p>}
            
            {/* FIX: Removed action attribute, added onSubmit */}
            <form className="signup-form" onSubmit={handleSignUp}>
                <div className="input-group">
                    <label htmlFor="fullname">Full Name</label>
                    {/* FIX: Added value and onChange to control the input */}
                    <input type="text" id="fullname" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Enter your full name" required/>
                </div>
                
                <div className="input-group">
                    <label htmlFor="email">Email Address</label>
                    {/* FIX: Added value and onChange to control the input */}
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required/>
                </div>

                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    {/* FIX: Added value and onChange to control the input */}
                    <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a strong password" required/>
                </div>

                <div className="input-group">
                    <label htmlFor="confirm-password">Confirm Password</label>
                    {/* FIX: Added value and onChange to control the input */}
                    <input type="password" id="confirm-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Repeat your password" required/>
                </div>
                
                <div className="terms-group">
                    {/* FIX: Added checked and onChange to control the checkbox */}
                    <input type="checkbox" id="terms" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} required/>
                    {/* FIX: Changed <a> to <Link> for internal navigation */}
                    <label htmlFor="terms">I agree to the <Link to="/terms">Terms & Conditions</Link></label>
                </div>

                <button type="submit" className="signup-btn">Create Account</button>
            </form>

            <div className="separator">
                <div className="line"></div>
            </div>
            <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
    </div>
  );
}
        
// 3. Login Component (Corrected)
function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(user => user.email === email && user.password === password);

    if (user) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('currentUser', JSON.stringify(user));
      setError('');
      navigate('/homepage');
    } else {
      setError("Invalid email or password.");
    }
  }

  return (
    // FIX: Changed class to className
    <div className="login-container">
        {/* FIX: Removed action/method, added onSubmit */}
        <form onSubmit={handleLogin} className="login-form">
            <h2>Login</h2>

            {/* FIX: Display error message */}
            {error && <p className="error">{error}</p>}
            
            <div className="input-group">
                <label htmlFor="email">Email</label> {/* Use email for consistency */}
                {/* FIX: Added value and onChange, changed id/name to email */}
                <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required/>
            </div>
            
            <div className="input-group">
                <label htmlFor="password">Password</label>
                {/* FIX: Added value and onChange */}
                <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required/>
            </div>
            
            <div className="options">
                <label className="remember-me">
                    <input type="checkbox" name="remember"/> Remember Me
                </label>
                {/* FIX: Changed <a> to <Link> */}
                <Link to="/reset-password" className="forgot-password">Forgot Password?</Link>
            </div>
            
            <button type="submit">Login</button>
            
            <div className="signup-link">
                <p>Don't have an account?</p> 
                {/* FIX: The main error fix! Changed {/signup} to "/signup" */}
                <Link to="/signup">Sign Up</Link>
            </div>
        </form>
    </div>
  );
}

// 4. Protected HomePage Component (No changes needed)
function HomePage() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  return (
    <div className="card">
      <h1>Welcome, {currentUser ? currentUser.fullName : 'User'}!</h1>
      <p>This is prudent homepage.</p>
      <button className="logout-btn" onClick={handleLogout}>Logout</button>
    </div>
  );
}

// 5. Reset Password Component 
function ResetPassword() {
  const [email, setEmail] = useState(''); // FIX: Added email state
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(''); // FIX: Added confirm password state
  const [message, setMessage] = useState({ text: '', type: ''});
  const navigate = useNavigate();

  function handleReset(e) {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage({ text: 'Passwords do not match.', type: 'error' });
      return;
    }
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(user => user.email === email);

    if (userIndex !== -1) {
      users[userIndex].password = newPassword;
      localStorage.setItem('users', JSON.stringify(users));
      setMessage({ text: 'Password reset successful!', type: 'success' });
      
    } else {
      setMessage({ text: 'No account found with that email.', type: 'error'});
    }
  }

  return (
   // FIX: Changed class to className
   <div className="password-container">
        <h2>Set New Password</h2>
        <p>Your new password must be strong and secure.</p>
        
        {/* FIX: Display feedback messages */}
        {message.text && <p className={message.type}>{message.text}</p>}

        {/* FIX: Removed action, added onSubmit */}
        <form onSubmit={handleReset}>
            <div className="input-group">
                <label htmlFor="email">Email Address</label>
                {/* FIX: Added email input to find the user */}
                <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your account email" required/>
            </div>
            <div className="input-group">
                <label htmlFor="new-password">New Password</label>
                {/* FIX: Added value and onChange */}
                <input type="password" id="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" required/>
            </div>
            <div className="input-group">
                <label htmlFor="confirm-password">Confirm Password</label>
                {/* FIX: Added value and onChange */}
                <input type="password" id="confirm-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm new password" required/>
            </div>
            <button type="submit" className="submit-btn">Reset Password</button>
        </form>
        <p><Link to="/login">Back to Login</Link></p>
    </div>
  );
}

// 6. A simple Terms and Conditions page (No changes needed)
function TermsAndConditions() {
    return (
        <div className="card">
            <h2>Terms & Conditions</h2>
            <p style={{textAlign: 'left'}}>
                TERMS&CONDITIONS
            </p>
            <Link to="/signup">Back to Sign Up</Link>
        </div>
    );
}

// 7. Protected Route Utility (No changes needed)
function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  return isLoggedIn ? children : <Navigate to="/login" />;
}

// Render the application
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);