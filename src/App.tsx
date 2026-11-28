import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { I18nProvider } from './i18n/I18nContext';
import { AnnouncementProvider } from './context/AnnouncementContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { PageTransition } from './components/PageTransition';
import { Home } from './pages/Home';
import { Classes } from './pages/Classes';
import { Training } from './pages/Training';
import { Membership } from './pages/Membership';
import { Gym } from './pages/Gym';
import { Visit } from './pages/Visit';
import { FAQ } from './pages/FAQ';
import { NotFound } from './pages/NotFound';
import { DashboardLayout } from './dashboard/DashboardLayout';
import { Login } from './dashboard/Login';
import { Overview } from './dashboard/Overview';
import { Inbox } from './dashboard/Inbox';
import { Announcements } from './dashboard/Announcements';
import { Roster } from './dashboard/Roster';
import { Memberships } from './dashboard/Memberships';
import { Content } from './dashboard/Content';

const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <Header />
    <main className="min-h-screen">
      <PageTransition>{children}</PageTransition>
    </main>
    <Footer />
    <MobileBottomBar />
  </>
);

function App() {
  return (
    <I18nProvider>
      <AnnouncementProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/classes" element={<PublicLayout><Classes /></PublicLayout>} />
            <Route path="/training" element={<PublicLayout><Training /></PublicLayout>} />
            <Route path="/membership" element={<PublicLayout><Membership /></PublicLayout>} />
            <Route path="/gym" element={<PublicLayout><Gym /></PublicLayout>} />
            <Route path="/visit" element={<PublicLayout><Visit /></PublicLayout>} />
            <Route path="/faq" element={<PublicLayout><FAQ /></PublicLayout>} />

            {/* Dashboard Routes */}
            <Route path="/dashboard/login" element={<Login />} />
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Overview />} />
              <Route path="inbox" element={<Inbox />} />
              <Route path="announcements" element={<Announcements />} />
              <Route path="roster" element={<Roster />} />
              <Route path="memberships" element={<Memberships />} />
              <Route path="content" element={<Content />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
          </Routes>
        </BrowserRouter>
      </AnnouncementProvider>
    </I18nProvider>
  );
}

export default App;
