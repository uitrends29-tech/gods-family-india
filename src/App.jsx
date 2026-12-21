import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import Home from "./pages/Home";
import AboutUs from "./pages/about/AboutUs";
import Evangelism from "./pages/ministries/Evangelism";
import PrayerCounselling from "./pages/ministries/PrayerCounselling";
import FollowUp from "./pages/ministries/FollowUp";
import SoulWinning from "./pages/ministries/SoulWinning";
import Discipleship from "./pages/ministries/Discipleship";
import ChurchPlanting from "./pages/ministries/ChurchPlanting";
import LoveAndCompassion from "./pages/ministries/LoveAndCompassion";
import MeetingsPrograms from "./pages/ministries/MeetingsPrograms";
import Contact from "./pages/Contact";
import Membership from "./pages/Membership";
import MissionVision from "./pages/about/MissionVision";
import FounderTestimony from "./pages/about/FounderTestimony";
import FounderNewLife from "./pages/about/FounderNewLife";
import FounderWifeTestimony from "./pages/about/FounderWifeTestimony";
import VillageMinistry from "./pages/ministries/VillageMinistry";
import GospelLiterature from "./pages/ministries/GospelLiterature";
import SocialMediaMinistry from "./pages/ministries/SocialMediaMinistry";
import PrayerTowerMinistry from "./pages/ministries/PrayerTowerMinistry";
import OnlinePrayerMeeting from "./pages/ministries/OnlinePrayerMeeting";
import OnlineFastingPrayerMeeting from "./pages/ministries/OnlineFastingPrayerMeeting";
import HouseVisit from "./pages/ministries/HouseVisit";
import WhatsAppGroups from "./pages/ministries/WhatsAppGroups";
import BibleStudyGroups from "./pages/ministries/BibleStudyGroups";
import BaptismPrograms from "./pages/ministries/BaptismPrograms";
import DiscipleshipPrograms from "./pages/ministries/DiscipleshipPrograms";
import BuildingChurches from "./pages/ministries/BuildingChurches";
import SundaySchoolPrograms from "./pages/ministries/SundaySchoolPrograms";
import CompassionPrograms from "./pages/ministries/CompassionPrograms";
import ChildrenMinistry from "./pages/ministries/ChildrenMinistry";
import EventsAndPrograms from "./pages/ministries/EventsAndPrograms";
import GeneralDonation from "./pages/donations/GeneralDonation";
import OnlineDonation from "./pages/donations/OnlineDonation";
import DonationForm from "./pages/donations/DonationForm";
import Donations from "./pages/donations/Donations";
import Gallery from "./pages/gallery/Gallery";
import PhotoGallery from "./pages/gallery/PhotoGallery";
import VideoGallery from "./pages/gallery/VideoGallery";
import { navigationItems } from "./data/navigation";
import ScrollToTop from "./components/layout/ScrollToTop";
import "./App.css";
import PrayerRequest from "./pages/prayer/PrayerRequest";
import CMC from "./pages/ministries/CMC";

function PlaceholderPage() {
  const location = useLocation();

  const allItems = navigationItems.flatMap((item) => [
    item,
    ...(item.children || []),
  ]);

  const currentPage = allItems.find((item) => item.path === location.pathname);

  const title =
    location.pathname === "/prayer-request"
      ? "Prayer Request"
      : currentPage?.label || "Page";

  return (
    <section className="placeholder-page">
      <div className="container">
        <p className="placeholder-eyebrow">GOD'S FAMILY INDIA</p>
        <h1>{title}</h1>
        <p>We are preparing this page. Please check back soon.</p>
      </div>
    </section>
  );
}

function AppRoutes() {
  const allItems = navigationItems.flatMap((item) => [
    item,
    ...(item.children || []),
  ]);

  const uniquePaths = [
    ...new Set(
      allItems
        .map((item) => item.path)
        .filter(
          (path) =>
            path &&
            path !== "/" &&
            path !== "/contact" &&
            path !== "/about-us/mission-vision" &&
            path !== "/about-us/founder-testimony" &&
            path !== "/about-us/founder-new-life" &&
            path !== "/about-us/founder-wife-testimony" &&
            path !== "/evangelism/village-ministry" &&
            path !== "/evangelism/gospel-literature" &&
            path !== "/evangelism/social-media" &&
            path !== "/prayer-counselling/prayer-tower" &&
            path !== "/prayer-counselling/online-prayer-meeting" &&
            path !== "/prayer-counselling/online-fasting-prayer-meeting" &&
            path !== "/follow-up/house-visit" &&
            path !== "/follow-up/whatsapp-groups" &&
            path !== "/follow-up/bible-study-groups" &&
            path !== "/soul-winning/baptism-programs" &&
            path !== "/discipleship/discipleship-programs" &&
            path !== "/church-planting/building-churches" &&
            path !== "/church-planting/sunday-school-programs" &&
            path !== "/love-and-compassion/compassion-programs" &&
            path !== "/love-and-compassion/children-ministry" &&
            path !== "/meetings-programs/events-and-programs" &&
            path !== "/donations" &&
            path !== "/donations/general-donation" &&
            path !== "/donations/online-donation" &&
            path !== "/donations/donation-form" &&
            path !== "/donations/membership-form" &&
            path !== "/gallery" &&
            path !== "/gallery/photo-gallery" &&
            path !== "/gallery/video-gallery" &&
            path !== "/prayer-request"
        ),
    ),
  ];

  const ministryPages = {
    "/evangelism": <Evangelism />,
    "/prayer-counselling": <PrayerCounselling />,
    "/follow-up": <FollowUp />,
    "/soul-winning": <SoulWinning />,
    "/discipleship": <Discipleship />,
    "/church-planting": <ChurchPlanting />,
    "/love-and-compassion": <LoveAndCompassion />,
    "/meetings-programs": <MeetingsPrograms />,
    "/compassion-mercy-care" : <CMC/>
  };

  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          {uniquePaths.map((path) => (
            <Route
              key={path}
              path={path}
              element={
                path === "/about-us" ? (
                  <AboutUs />
                ) : (
                  ministryPages[path] || <PlaceholderPage />
                )
              }
            />
          ))}
          <Route path="/donations/membership-form" element={<Membership />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about-us/mission-vision" element={<MissionVision />} />
          <Route
            path="/about-us/founder-testimony"
            element={<FounderTestimony />}
          />
          <Route
            path="/about-us/founder-new-life"
            element={<FounderNewLife />}
          />
          <Route
            path="/about-us/founder-wife-testimony"
            element={<FounderWifeTestimony />}
          />
          <Route
            path="/evangelism/village-ministry"
            element={<VillageMinistry />}
          />
          <Route
            path="/evangelism/gospel-literature"
            element={<GospelLiterature />}
          />
          <Route
            path="/evangelism/social-media"
            element={<SocialMediaMinistry />}
          />
          <Route
            path="/prayer-counselling/prayer-tower"
            element={<PrayerTowerMinistry />}
          />
          <Route
            path="/prayer-counselling/online-prayer-meeting"
            element={<OnlinePrayerMeeting />}
          />
          <Route
            path="/prayer-counselling/online-fasting-prayer-meeting"
            element={<OnlineFastingPrayerMeeting />}
          />
          <Route path="/follow-up/house-visit" element={<HouseVisit />} />
          <Route
            path="/follow-up/whatsapp-groups"
            element={<WhatsAppGroups />}
          />
          <Route
            path="/follow-up/bible-study-groups"
            element={<BibleStudyGroups />}
          />
          <Route
            path="/soul-winning/baptism-programs"
            element={<BaptismPrograms />}
          />
          <Route
            path="/discipleship/discipleship-programs"
            element={<DiscipleshipPrograms />}
          />
          <Route
            path="/church-planting/building-churches"
            element={<BuildingChurches />}
          />
          <Route
            path="/church-planting/sunday-school-programs"
            element={<SundaySchoolPrograms />}
          />
          <Route
            path="/love-and-compassion/compassion-programs"
            element={<CompassionPrograms />}
          />

          <Route
            path="/love-and-compassion/children-ministry"
            element={<ChildrenMinistry />}
          />
          <Route
            path="/meetings-programs/events-and-programs"
            element={<EventsAndPrograms />}
          />
          <Route path="/donations" element={<Donations />} />
          <Route path="/donations" element={<Donations />} />
          <Route
            path="/donations/general-donation"
            element={<GeneralDonation />}
          />
          <Route
            path="/donations/online-donation"
            element={<OnlineDonation />}
          />
          <Route path="/donations/donation-form" element={<DonationForm />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/gallery/photo-gallery" element={<PhotoGallery />} />
          <Route path="/gallery/video-gallery" element={<VideoGallery />} />
          <Route path="/prayer-request" element={<PrayerRequest />} />
          <Route path="*" element={<PlaceholderPage />} />
        </Route>
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
