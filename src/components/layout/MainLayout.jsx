
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from '../common/WhatsappButton';

function MainLayout() {
  return (
    <>
      <Header />
      {/* <Navbar /> */}

      <main>
        <Outlet />
      </main>
      <WhatsAppButton />


      <Footer />
    </>
  );
}

export default MainLayout;
