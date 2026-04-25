import { Box } from 'lucide-react'
import React from 'react'
import Button from './components/ui/Button';
import { useOutletContext } from 'react-router';

// Make sure AuthContext is defined or imported
interface AuthContext {
  isSignedin: boolean;
  userName: string | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

const Navbar = () => {
  const { isSignedin, userName, signIn, signOut } = useOutletContext<AuthContext>();

  const handleAuthClick = async () => {
    if (isSignedin) {
      try {
        await signOut();
      } catch (e) {
        console.error(`putter sign out failed: ${e}`);
      }
    } else {
      try {
        await signIn();
      } catch (e) {
        console.error(`putter sign in failed: ${e}`);
      }
    }
  }; // Fixed: Added closing brace for the function

  return (
    <header className='navbar'>
      <nav className='inner'>
        <div className='left'>
          <div className='brand'>
            <Box className='logo' />
            <span className='name'>Homify</span>
          </div>

          <ul className='links'>
            <a href='#'>Product</a>
            <a href='#'>Pricing</a>
            <a href='#'>Community</a>
            <a href='#'>Enterprise</a>
          </ul>
        </div>

        <div className='actions'>
          {/* Fixed: Changed isSignedIn to isSignedin to match your hook destructuring */}
          {isSignedin ? (
            <>
              <span className='greeting'>{userName ? `Hi ${userName}` : 'Signed in'}</span>
              <Button size='sm' onClick={handleAuthClick} className='btn'>Log out</Button>
            </>
          ) : (
            <>
              <Button onClick={handleAuthClick} size='sm' variant='ghost'>Log in</Button>
              <a href='#upload' className='cta'>Get Started</a>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}; // Fixed: Added closing brace for the component

export default Navbar;