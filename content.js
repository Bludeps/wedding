/* =========================================================================
   WEDDING CONTENT — the only file that needs editing when the artwork,
   names, times or wording change. Every section of the site renders from
   this object. Names are stored exactly as printed on the invitation.
   ========================================================================= */
window.WEDDING = {
  couple: {
    groom: "Emil Benedict Enanoria Carbajosa",
    bride: "Shannen Faye Abello Cui",
    groomShort: "Emil",
    brideShort: "Shannen"
  },

  wedding: {
    /* Countdown target. 9:00 AM Philippine time, January 9, 2027. */
    iso: "2027-01-09T09:00:00+08:00",
    monthShort: "JAN",
    day: "09",
    year: "2027",
    weekday: "SATURDAY",
    dateLong: "JANUARY 09, 2027",
    timeShort: "9:00 AM",
    timeWords: "AT NINE IN THE MORNING",
    timezone: "Philippine Time"
  },

  ceremony: {
    label: "THE CEREMONY",
    name: "SAN CARLOS BORROMEO CATHEDRAL PARISH",
    address: "SAN CARLOS CITY, NEGROS OCCIDENTAL",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=San%20Carlos%20Borromeo%20Cathedral%20Parish%2C%20San%20Carlos%20City%2C%20Negros%20Occidental"
  },

  reception: {
    label: "RECEPTION WILL IMMEDIATELY FOLLOW AT",
    name: "10.9 Restobar",
    address: "SAN CARLOS CITY, NEGROS OCCIDENTAL",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=10.9%20Restobar%2C%20San%20Carlos%20City%2C%20Negros%20Occidental"
  },

  contact: {
    phoneDisplay: "09764276176",
    phoneHref: "tel:+639764276176",
    /* Leave empty until Emil supplies the Messenger link; the button hides itself. */
    messengerUrl: "https://m.me/lime.carbajosa"
  },

  rsvp: {
    label: "CONFIRM YOUR ATTENDANCE",
    url: "https://script.google.com/macros/s/AKfycbzKV8XJ0lO4XC31xisDoGusx-bOzBbBP_dN67CpdbR_fYKA1SV7oPlGOAQ2_HeiGXzicg/exec",
    deadline: "SUNDAY, DECEMBER 27",
    note: "One reply per guest. Please reply only for your household."
  },

  /* Seats reserved line: shown only when seatLine.enabled is true and a
     number is supplied (per household, from the RSVP data later). */
  seatLine: { enabled: false, seats: null },

  parents: {
    groomLabel: "Parents of the Groom",
    brideLabel: "Parents of the Bride",
    groom: ["BENITO S. CARBAJOSA, JR.", "ELIZABETH E. CARBAJOSA"],
    bride: ["ARN A. CUI", "CATHERINE A. CUI"]
  },

  principalSponsors: {
    left: [
      "MR. JAMES JOHN KORDZIKOWSKI",
      "MR. WILFREDO A. CAMANAL",
      "MR. VOLTAIRE L. MANUEL",
      "MR. ALLAN M. BABA",
      "MR. ACE JOSEPH A. DINEROS",
      "MR. ARTHUR Q. ENANORIA",
      "MR. ROMEO Q. ENANORIA",
      "MR. RALITO S. CARBAJOSA",
      "MR. ANTONIO PASTETIO",
      "MR. ALBERTO Q. ENANORIA"
    ],
    right: [
      "MRS. VANISSA E. KORDZIKOWSKI",
      "MRS. MILLIE PHOEBE L. CAMANAL",
      "MRS. ANITA G. MANUEL",
      "MRS. JULIET P. BABA",
      "MRS. GINA V. DINEROS",
      "MRS. MARIA ANTONIA S. ENANORIA",
      "MRS. JULIE SINODIVILA",
      "MRS. ANALIE P. CARBAJOSA",
      "MRS. CHEEREL C. PASTETIO",
      "MRS. KIM D. ENANORIA"
    ]
  },

  secondarySponsors: [
    { group: "Candles", names: ["MR. GODOFREDO E. KYAMKO, JR.", "MRS. VIVIEN O. KYAMKO"] },
    { group: "Veil", names: ["MR. MARIO NIÑO S. CARBAJOSA", "MRS. MYTH E. CARBAJOSA"] },
    { group: "Cord", names: ["MR. NEBRON S. CARBAJOSA", "MRS. ROXANNE C. SUMAQUE"] }
  ],

  entourage: {
    bestMan: { label: "Best Man", name: "JANN-ARON BENELLI E. CARBAJOSA" },
    maidOfHonor: { label: "Maid of Honor", name: "MAURENE A. ESPESOR" },
    groomsmenLabel: "Groomsmen",
    bridesmaidsLabel: "Bridesmaids",
    groomsmen: [
      "STEPHENE RAY A. CUI",
      "JAMES LIBUMFACIL",
      "JON ZACHARY CATAMCO",
      "IVAN REY MALIGRO",
      "JASPER SUICO",
      "VINCENT JOSHUA FERRAREN",
      "JOHN LYMWIN LIBRADO"
    ],
    bridesmaids: [
      "ANGELIE B. GOMEZ",
      "KRISTAL CHYNN AIRELLE L. CAMANAL",
      "LIANE MAE M. RONQUILLO",
      "KURL LAUGHNANE E. CARBAJOSA",
      "YANNIE KAYE A. NAMIA",
      "SAMANTHA P. BOONGALING",
      "DESIREE S. BLESARIO",
      "KIER C. LIBRE"
    ],
    flowerGirlsLabel: "Flower Girls",
    flowerGirls: [
      "KAMIL DREAM VALDERRAMA",
      "SORN ONDREA ALQUIZAR",
      "RIHAN GRETEL S. CUI",
      "MYTA MAYONETTE C. ALQUIZAR"
    ],
    bearers: [
      { label: "Coin Bearer", name: "KIRK JIBREL VALDERRAMA" },
      { label: "Ring Bearer", name: "RAPHAEL ALVAREZ" },
      { label: "Bible Bearer", name: "GODGIVENSON E. CARBAJOSA" }
    ]
  },

  details: {
    heading: "DETAILS",
    headingSub: "of the day",
    intro: "We kindly encourage our guests to wear these colors for our special day — note: Please refrain from wearing white as it's traditionally reserved for the bride.",
    motifLabel: "MOTIF",
    motif: "NAVY BLUE & BLUSH PINK",
    swatches: ["#D7E4F5", "#A5B5CF", "#DCEDFD", "#B5C7DF", "#AFC8E7", "#F6D8D8"],
    dressCode: {
      title: "Dress Code",
      formality: "SEMI-FORMAL ATTIRE",
      groups: [
        { label: "Ninong", text: "BARONG TAGALOG AND BLACK PANTS" },
        { label: "Ninang", text: "LONG GOWN / CHAMPAGNE DRESS" },
        { label: "Guests — Male", text: "POLO / LONG SLEEVE, SLACKS PANTS" },
        { label: "Guests — Female", text: "BLOUSE & LONG SKIRTS" }
      ],
      note: "WE KINDLY ASK OUR GUESTS TO ADHERE WITH THE SPECIFIC DRESS CODE. PLEASE AVOID WEARING WHITE OR BLACK DRESS, DENIM JEANS, SHORTS AND SLIPPERS"
    },
    gifts: {
      title: "A Note on Gifts",
      text: "Your presence at our wedding is the greatest gift we could ever receive. However, should you wish to bless us with a gift, a monetary contribution toward our future together would be sincerely appreciated."
    },
    timelineLabel: "Timeline",
    timeline: [
      { label: "CEREMONY", icon: "rings" },
      { label: "PHOTOS", icon: "camera" },
      { label: "PICA-PICA", icon: "snack" },
      { label: "LUNCH", icon: "plate" },
      { label: "PARTY / MUSIC", icon: "music" }
    ]
  },

  closing: {
    line: "WE LOOK FORWARD TO CELEBRATING WITH YOU!",
    note: "Kindly confirm your attendance through the RSVP form. If your name is not in the list, message us on Messenger or call us and we will add you."
  }
};
