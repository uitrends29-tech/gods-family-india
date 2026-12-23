
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButtonContact from '../common/WhatsAppButtonContact';

function MainLayout() {
  return (
    <>
      <Header />
      {/* <Navbar /> */}

      <main>
        <Outlet />
      </main>
      <WhatsAppButtonContact />


      <Footer />
    </>
  );
}

export default MainLayout;
