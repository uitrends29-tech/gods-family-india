export const navigationItems = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "About Us",
    path: "/about-us",
    children: [
      { label: "Mission and Vision", path: "/about-us/mission-vision" },
      { label: "Founder's Testimony", path: "/about-us/founder-testimony" },
      { label: "Founder's New Life", path: "/about-us/founder-new-life" },
      {
        label: "Founder's Wife Testimony",
        path: "/about-us/founder-wife-testimony",
      },
      { label: "Contact Form", path: "/contact" },
    ],
  },
  {
    label: "Evangelism",
    path: "/evangelism",
    children: [
      { label: "Village Ministry", path: "/evangelism/village-ministry" },
      {
        label: "Gospel Literature Ministry",
        path: "/evangelism/gospel-literature",
      },
      { label: "Social Media Ministry", path: "/evangelism/social-media" },
    ],
  },
  {
    label: "Prayer and Counselling",
    path: "/prayer-counselling",
    children: [
      {
        label: "Prayer Tower Ministry",
        path: "/prayer-counselling/prayer-tower",
      },
      {
        label: "Online Prayer Meeting",
        path: "/prayer-counselling/online-prayer-meeting",
      },
      {
        label: "Online Fasting Prayer Meeting",
        path: "/prayer-counselling/online-fasting-prayer-meeting",
      },
    ],
  },
  {
    label: "Follow Up",
    path: "/follow-up",
    children: [
      { label: "House Visit", path: "/follow-up/house-visit" },
      { label: "WhatsApp Groups", path: "/follow-up/whatsapp-groups" },
      { label: "Bible Study Groups", path: "/follow-up/bible-study-groups" },
    ],
  },
  {
    label: "Soul Winning",
    path: "/soul-winning",
    children: [
      { label: "Baptism Programs", path: "/soul-winning/baptism-programs" },
    ],
  },
  {
    label: "Discipleship",
    path: "/discipleship",
    children: [
      {
        label: "Discipleship Programs",
        path: "/discipleship/discipleship-programs",
      },
    ],
  },
  {
    label: "Church Planting",
    path: "/church-planting",
    children: [
      {
        label: "Building Churches",
        path: "/church-planting/building-churches",
      },
      {
        label: "Sunday School Programs",
        path: "/church-planting/sunday-school-programs",
      },
    ],
  },
  {
    label: "Love and Compassion",
    path: "/love-and-compassion",
    children: [
      {
        label: "Compassion Programs",
        path: "/love-and-compassion/compassion-programs",
      },
      {
        label: "Children Ministry",
        path: "/love-and-compassion/children-ministry",
      },
      {
        label: "C.M.C.",
        path: "/compassion-mercy-care"
      }
    ],
  },
  {
    label: "Meetings and Programs",
    path: "/meetings-programs",
    children: [
      { label: "Events and Programs",  path: "/meetings-programs/events-and-programs" },
    ],
  },
  {
    label: "Donations",
    path: "/donations",
    children: [
      { label: "General Donation",  path: "/donations/general-donation" },
      { label: "Online Donation", path: "/donations/online-donation" },
      { label: "Membership Form", path: "/donations/membership-form" },
      { label: "Donation Form", path: "/donations/donation-form" },
    ],
  },
  {
    label: "Gallery",
    path: "/gallery",
    children: [
    {
      label: "Photo Gallery",
      path: "/gallery/photo-gallery",
    },
    {
      label: "Video Gallery",
      path: "/gallery/video-gallery",
    },
  ],
  },
];
