import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import { ROUTES } from '../constants';

interface SignUpPageProps {
  onSignUp: () => void;
}

const SignUpPage: React.FC<SignUpPageProps> = ({ onSignUp }) => {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background-dark p-4 text-white">
      <div className="w-full max-w-sm space-y-8">
        
        <Logo />

        {/* Form Section */}
        <div className="space-y-4">
          <div>
            <label htmlFor="full-name" className="sr-only">Full Name</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">person</span>
              <input 
                id="full-name"
                className="form-input h-14 w-full rounded-lg border-none bg-surface-dark p-4 pl-12 text-base text-white placeholder:text-gray-500 focus:outline-0 focus:ring-2 focus:ring-primary/80" 
                placeholder="Full Name" 
                type="text" 
              />
            </div>
          </div>
          <div>
            <label htmlFor="email-address" className="sr-only">Email Address</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">mail</span>
              <input 
                id="email-address"
                className="form-input h-14 w-full rounded-lg border-none bg-surface-dark p-4 pl-12 text-base text-white placeholder:text-gray-500 focus:outline-0 focus:ring-2 focus:ring-primary/80" 
                placeholder="Email" 
                type="email" 
              />
            </div>
          </div>
          <div>
            <label htmlFor="password-input" className="sr-only">Password</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">lock</span>
              <input 
                id="password-input"
                className="form-input h-14 w-full rounded-lg border-none bg-surface-dark p-4 pl-12 pr-12 text-base text-white placeholder:text-gray-500 focus:outline-0 focus:ring-2 focus:ring-primary/80" 
                placeholder="Password" 
                type={passwordVisible ? 'text' : 'password'}
              />
              <button 
                onClick={() => setPasswordVisible(!passwordVisible)} 
                className="absolute right-0 flex h-full items-center px-4 text-gray-400"
                aria-label={passwordVisible ? "Hide password" : "Show password"}
              >
                <span className="material-symbols-outlined">{passwordVisible ? 'visibility_off' : 'visibility'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="space-y-5 pt-4">
          <button onClick={onSignUp} className="flex h-12 w-full items-center justify-center rounded-xl bg-primary px-5 text-lg font-bold text-white transition-opacity hover:opacity-90">
            Create Account
          </button>
          
          <div className="text-center">
            <p className="text-sm text-gray-400">Already have an account? <Link to={ROUTES.LOGIN} className="font-semibold text-primary hover:underline">Log In</Link></p>
          </div>

          <div className="flex items-center gap-4">
            <hr className="w-full border-t border-surface-dark"/>
            <span className="text-xs text-gray-500">or continue with</span>
            <hr className="w-full border-t border-surface-dark"/>
          </div>
          
          <button onClick={onSignUp} className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-surface-dark bg-background-dark px-5 text-base font-medium text-gray-200 transition-colors hover:bg-surface-dark">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25C22.56 11.45 22.49 10.68 22.36 9.93H12.25V14.4H18.16C17.88 15.86 17.06 17.11 15.82 17.91V20.44H19.53C21.5 18.61 22.56 15.69 22.56 12.25Z" fill="#4285F4"></path>
              <path d="M12.25 23C15.22 23 17.72 22.01 19.53 20.44L15.82 17.91C14.82 18.57 13.62 18.99 12.25 18.99C9.72 18.99 7.57 17.33 6.74 15.01H2.92V17.54C4.7 20.9 8.12 23 12.25 23Z" fill="#34A853"></path>
              <path d="M6.74 15.01C6.49 14.28 6.35 13.49 6.35 12.67C6.35 11.85 6.49 11.06 6.74 10.33V7.8H2.92C2.04 9.56 1.5 11.53 1.5 13.67C1.5 15.81 2.04 17.78 2.92 19.54L6.74 15.01Z" fill="#FBBC05"></path>
              <path d="M12.25 6.34C13.77 6.34 15.09 6.88 16.03 7.77L19.61 4.19C17.72 2.45 15.22 1.33 12.25 1.33C8.12 1.33 4.7 3.44 2.92 6.8L6.74 9.33C7.57 7.01 9.72 5.34 12.25 5.34Z" fill="#EA4335"></path>
            </svg>
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;