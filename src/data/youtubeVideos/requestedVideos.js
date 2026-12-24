
const createCategory = (id, title, videoIds) => ({
  id,
  title,
  videos: videoIds.map((videoId) => ({
    id: videoId,
    url: `https://youtu.be/${videoId}`,
    note: "",
  })),
});

export const requestedVideos = {
  // ==========================================
  // 1. HOME PAGE
  // ==========================================

  pastorPRPani: createCategory(
    "pastorPRPani",
    "Pastor P. R. Pani",
    [
      "lqAYJ1O4bC4",
      "oF-oZ6ffNJU",
      "ccfeMfzh7n4",
      "xXuWj3NCYfM",
      "kNtUYLwqSWM",
      "TenTXMEtjO8",
    ]
  ),

  christinaPani: createCategory(
    "christinaPani",
    "Sister Christina Pani",
    [
      "oj9MUqtdwZ0",
      "6PyXeE5yh1w",
      "WL8sLBiHho8",
      "LA-YoQFrRAw",
      "LJ3OBgkYBsk",
      "cw3fnR8GgaA",
    ]
  ),

  // ==========================================
  // 2. EVANGELISM
  // ==========================================

  socialMediaShorts: createCategory(
    "ownShortsIntroduction",
    "Social Media Ministry – YouTube Shorts",
    [
      "p0UO60KOF3Q",
      "PQjKpwVLUOw",
      "MvceKo0jlUc",
    ]
  ),

  // ==========================================
  // 3. PRAYER AND COUNSELLING
  // ==========================================

  prayerTowerMinistry: createCategory(
    "requestedPrayerTowerMinistry",
    "Prayer Tower Ministry – Google Meet Recordings",
    [
      "zGraJuVMO_w",
      "axL7kEJ_wEo",
      "zEYQMkRaOzw",
    ]
  ),

  onlinePrayerMeeting: createCategory(
    "requestedOnlinePrayerMeeting",
    "Online Prayer Meeting – Google Meet Recordings",
    [
      "yYSNu66VuEc",
      "O7_XmPaqF3k",
      "74FBAtEXuaE",
    ]
  ),

  onlineFastingPrayerMeeting: createCategory(
    "requestedOnlineFastingPrayerMeeting",
    "Online Fasting Prayer Meeting – Google Meet Recordings",
    [
      "efdMYb82e6k",
      "NsWsDQRFwYs",
      "e2EMMgX04Lk",
    ]
  ),

  // ==========================================
  // 4. FOLLOW UP
  // ==========================================

  houseVisit: createCategory(
    "requestedHouseVisit",
    "House Visit – Ministry Videos",
    [
      "Hp9DSoR8sek",
      "ccfeMfzh7n4",
      "xXuWj3NCYfM",
    ]
  ),

  whatsappGroups: createCategory(
    "requestedWhatsAppGroups",
    "WhatsApp Spiritual Groups – Ministry Videos",
    [
      "OFdE7zHN560",
      "VJuX0QitceA",
      "E8kvgawaoO4",
    ]
  ),

  // ==========================================
  // 5. BIBLE STUDY GROUP
  // ==========================================

  bibleStudyGroup: createCategory(
    "requestedBibleStudyGroup",
    "Bible Study Group – Google Meet Recordings",
    [
      "kNtUYLwqSWM",
      "TenTXMEtjO8",
      "NhsrKsPfTOM",
    ]
  ),

  // ==========================================
  // 6. SOUL WINNING – BAPTISM
  // ==========================================

  baptismProgram: createCategory(
    "requestedBaptismProgram",
    "Baptism Program – Ministry Videos",
    [
      "MvceKo0jlUc",
      "zGraJuVMO_w",
      "axL7kEJ_wEo",
      "tYH1_OD5VFw",
      "p0UO60KOF3Q",
      "PQjKpwVLUOw",
    ]
  ),

  // ==========================================
  // 7. DISCIPLESHIP
  // ==========================================

  discipleshipProgram: createCategory(
    "requestedDiscipleshipProgram",
    "Discipleship Program – Ministry Videos",
    [
      "tYH1_OD5VFw",
      "p0UO60KOF3Q",
      "PQjKpwVLUOw",
    ]
  ),

  // ==========================================
  // 8. CHURCH PLANTING
  // ==========================================

  buildingChurches: createCategory(
    "requestedBuildingChurches",
    "Building Churches – Ministry Videos",
    [
      "MvceKo0jlUc",
      "zGraJuVMO_w",
      "axL7kEJ_wEo",
      "zEYQMkRaOzw",
      "CachAjZyT9Y",
      "yYSNu66VuEc",
    ]
  ),

  sundaySchool: createCategory(
    "requestedSundaySchool",
    "Sunday School Programs – Ministry Videos",
    [
      "MvceKo0jlUc",
      "zGraJuVMO_w",
      "axL7kEJ_wEo",
      "zEYQMkRaOzw",
      "CachAjZyT9Y",
      "yYSNu66VuEc",
    ]
  ),

  // ==========================================
  // 9. LOVE AND COMPASSION
  // ==========================================

  compassionPrograms: createCategory(
    "requestedCompassionPrograms",
    "Compassion Programs – Ministry Videos",
    [
      "O7_XmPaqF3k",
      "74FBAtEXuaE",
      "efdMYb82e6k",
      "NsWsDQRFwYs",
      "e2EMMgX04Lk",
      "lsu4uYpbfl4",
    ]
  ),

  childrenMinistry: createCategory(
    "requestedChildrenMinistry",
    "Children Ministry – Videos",
    [
      "oIARTnEuPEg",
      "d9QbscT8JJg",
      "vcfUUD5c2Rc",
      "RG0x_V1bkEg",
      "fABKBxDyP-o",
    ]
  ),

  cmc: createCategory(
    "requestedCMC",
    "CMC – Ministry Videos",
    [
      "D7_tIl-mCVY",
      "nQzmLeL_fes",
      "qQZxRwrv05Y",
      "OLnBPRzLAx8",
      "046qwSQUkdQ",
      "_wq7h-Er3uk",
    ]
  ),

  // ==========================================
  // 10. MEETINGS AND PROGRAMS
  // ==========================================

  eventsAndPrograms: createCategory(
    "requestedEventsAndPrograms",
    "Events and Programs – Videos",
    [
      "FKphJjjBfSI",
      "f589MZOez-4",
      "C2j48yxhOrA",
      "nR1MSvZRmvg",
      "nCY8ob8Wuy8",
      "SDxeOyCbJks",
    ]
  ),

  // ==========================================
  // 11. DONATIONS
  // ==========================================

  donationVideos: createCategory(
    "requestedDonationVideos",
    "Donation – Ministry Videos",
    [
      "V3oUM9AAblk",
      "iS66RArTRyI",
      "TjmHWk1usos",
      "Zuxigw0SDBQ",
      "6ruZdEnUoew",
      "LQHb5JBn16s",
    ]
  ),

  // ==========================================
  // 12. MEMBERSHIP AND DONATION FORMS
  // ==========================================

  membershipDonationFormVideos: createCategory(
    "requestedMembershipDonationFormVideos",
    "Membership and Donation – Ministry Videos",
    [
      "yEYY7J4XqiY",
      "OH-fLu-o-Js",
      "5gpgFkext88",
      "WgTRCd1NWYM",
      "wDMeZM2qeBg",
      "dcgHz-UYt-E",
    ]
  ),
};

// Export all categories as an array if needed.
export const requestedVideoCategories = Object.values(requestedVideos);

export default requestedVideos;
