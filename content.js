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

  /* Hero welcome: Emil's own words, used exactly as he wrote them. Leave the
     body empty to hide the whole block. */
  welcome: {
    heading: "Welcome to Our Invitation",
    body: "Take your time. From the first page to the last, every little detail is a part of our story. We're so happy to share it with you."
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
    timeWords: "AT NINE O'CLOCK IN THE MORNING",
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
    deadline: "SUNDAY, DECEMBER 27, 2026",
    note: "One reply per household, please."
  },

  /* Seats reserved line: shown only when seatLine.enabled is true and a
     number is supplied (per household, from the RSVP data later). */
  seatLine: { enabled: false, seats: null },

  /* ---------- Our Story: Emil's own words, verbatim ---------- */
  story: {
    kicker: "A LOVE STORY YEARS IN THE MAKING",
    heading: "Red Strings of Fate",
    photo: { src: "album/MCH05370-1600.webp", small: "album/MCH05370-800.webp",
             w: 1600, h: 1066,
             alt: "Emil and Shannen looking at each other in the pines, her bouquet of white flowers in the foreground" },
    body: [
        "Some love stories begin with a grand introduction. Ours began with two strangers who didn't even know they had already met.",
        "Back in 2013, at Colegio de Sto. Tomas-Recoletos, our paths first crossed at the school gate. We were both familiar with the struggle of being late for the flag ceremony. Perhaps that was our first thing in common. We never spoke, never exchanged names, and never imagined that the stranger standing nearby would someday become someone so important.",
        "Fast forward to October 1, 2023. Life brought us together once again, this time with a little more purpose. We finally met, shared our first date at Paseo in Centermall, and what started as a simple day together became the beginning of something wonderful.",
        "From that day on, things only got better. One date turned into countless memories, conversations turned into a deeper connection, and two once-strangers slowly became each other's home.",
        "Looking back, perhaps we were never really strangers after all. We were just two people whose story hadn't started yet.",
        "And now, after all the unexpected turns, we're ready to write our favorite chapter yet, forever."
  ]
  },

  /* ---------- The album ---------- */
  film: {
    heading: 'Our Love, Our Story',
    lede: 'A little glimpse into our journey together.',
    poster: {
      src: 'film-poster-1600.jpg',
      srcset: 'film-poster-800.jpg 800w, film-poster-1600.jpg 1600w',
      w: 1920, h: 1080,
      alt: 'Emil and Shannen walking arm in arm through the pines'
    },
    playLabel: 'Play the film',
    runtime: '3:09',
    driveId: '1HEkLuNti_CUvOHTSRWEvfeA3jLnmMmO2',
    fallbackUrl: 'https://drive.google.com/file/d/1HEkLuNti_CUvOHTSRWEvfeA3jLnmMmO2/view'
  },
  gallery: {
    kicker: "THE ALBUM",
    heading: "Once Upon Our Forever",
    lede: "Somewhere between a dream and a memory, there was us.",
    quote: { line: "And the light in the trees was doing that thing it does.", label: "GOLDEN HOUR" },
    quoteAfter: 10,
    photos: [
        {
              "id": "MCH05307",
              "w": 800,
              "h": 533,
              "alt": "Emil and Shannen holding each other in the pines, low sun flaring between the trees"
        },
        {
              "id": "MCH05400",
              "w": 800,
              "h": 533,
              "alt": "The two of them standing small in a wide stand of pine trees"
        },
        {
              "id": "MCH05426",
              "w": 800,
              "h": 533,
              "alt": "Emil and Shannen sitting on a fallen log among tall trees"
        },
        {
              "id": "MCH05576",
              "w": 800,
              "h": 533,
              "alt": "The couple sitting on the grass at the foot of a big trunk"
        },
        {
              "id": "MCH05558",
              "w": 800,
              "h": 533,
              "alt": "Close view of them reading together, a bouquet of white flowers between them"
        },
        {
              "id": "MCH05560",
              "w": 800,
              "h": 1200,
              "alt": "Hands turning the pages of a book beside a bunch of white flowers"
        },
        {
              "id": "MCH05403",
              "w": 800,
              "h": 1200,
              "alt": "Shannen holding a bouquet of white flowers against her cream dress"
        },
        {
              "id": "MCH05579",
              "w": 800,
              "h": 1200,
              "alt": "Emil and Shannen standing close in the golden light"
        },
        {
              "id": "MCH05588",
              "w": 800,
              "h": 533,
              "alt": "The two of them embracing in warm evening light"
        },
        {
              "id": "MCH05591",
              "w": 800,
              "h": 533,
              "alt": "Close embrace, her bouquet of white flowers against his shoulder"
        },
        {
              "id": "MCH05609",
              "w": 800,
              "h": 1200,
              "alt": "The couple walking through the trees at dusk with a small lantern"
        },
        {
              "id": "MCH05637",
              "w": 800,
              "h": 533,
              "alt": "Emil and Shannen facing each other with a lantern held between them"
        },
        {
              "id": "MCH05835",
              "w": 800,
              "h": 533,
              "alt": "Sitting outside the green caravan at night, one of them holding a guitar"
        },
        {
              "id": "MCH05845",
              "w": 800,
              "h": 533,
              "alt": "The two of them sitting by the caravan with a book, lit from the doorway"
        },
        {
              "id": "MCH05854",
              "w": 800,
              "h": 533,
              "alt": "The green and cream caravan at night, its windows glowing"
        },
        {
              "id": "MCH05902",
              "w": 800,
              "h": 533,
              "alt": "Emil and Shannen seen through the rain-speckled caravan window, hands raised"
        },
        {
              "id": "MCH05935",
              "w": 800,
              "h": 533,
              "alt": "The caravan window lit from inside, seen from across the dark grass"
        },
        {
              "id": "MCH05960",
              "w": 800,
              "h": 533,
              "alt": "The front of the caravan at night, the name Bailey across the top"
        },
        {
              "id": "MCH05976",
              "w": 800,
              "h": 533,
              "alt": "Inside the caravan, the two of them reading on the bed"
        },
        {
              "id": "MCH06066",
              "w": 800,
              "h": 533,
              "alt": "Emil and Shannen laughing beside the fire, sparks in the air"
        },
        {
              "id": "MCH06086",
              "w": 800,
              "h": 533,
              "alt": "The couple sitting close by the campfire"
        },
        {
              "id": "MCH06090",
              "w": 800,
              "h": 533,
              "alt": "Emil and Shannen leaning into each other by the fire"
        }
  ]
  },

  /* ---------- Photos shared by guests (the QR code at the reception) ---------- */
  guestPhotos: {
    kicker: "SHARED BY OUR GUESTS",
    heading: "Photos from the Day",
    lede: "Every photograph our guests took, gathered in one place. If you were with us, add yours.",
    /* The upload web app's /exec URL. Leave empty and the whole section hides. */
    uploadUrl: "https://script.google.com/macros/s/AKfycbxEGHeIMTI0AI47v7saeI6YBhhf-JYPC6PIIkBRmwjCIEMsAmsl3W6tgNXq9fzD4oDYnA/exec",
    /* Leave empty to use uploadUrl for the list too. */
    listUrl: "",
    refreshSeconds: 60,
    max: 600
  },

  parents: {
    groomLabel: "Parents of the Groom",
    brideLabel: "Parents of the Bride",
    groom: ["Mr. Benito S. Carbajosa, Jr.", "Dr. Elizabeth Q. Enanoria-Carbajosa"],
    bride: ["Mr. Arn A. Cui", "Mrs. Catherine A. Cui"]
  },

  principalSponsors: {
    left: [
      "MR. JAMES JOHN KORDZIKOWSKI",
      "MR. WILFREDO A. CAMANAL",
      "MR. VOLTAIRE L. MANUEL",
      "MR. ALLAN M. BABA",
      "MR. ACE JOSEPH A. DINEROS",
      "DR. ARTHUR Q. ENANORIA",
      "MR. ROMEO Q. ENANORIA",
      "MR. RALITO S. CARBAJOSA",
      "MR. ANTONIO PASTETIO",
      "MR. ALBERTO Q. ENANORIA",
      "Mr. Cresencio Rosales, Jr.",
      "MR. JAMES SHANK",
      "JUDGE RICHARD ABANGAN"
    ],
    right: [
      "MRS. VANISSA E. KORDZIKOWSKI",
      "MRS. MILLIE PHOEBE L. CAMANAL",
      "MRS. ANITA G. MANUEL",
      "MRS. JULIET P. BABA",
      "MRS. GINA V. DINEROS",
      "DR. MARIA ANTONIA S. ENANORIA",
      "MRS. JULIE SINODIVILA",
      "MRS. ANALIE P. CARBAJOSA",
      "MRS. CHEEREL C. PASTETIO",
      "MRS. KIM D. ENANORIA",
      "Mrs. Vanessa Rosales",
      "MRS. DEBBIE REFUELA",
      "DR. VERONICA ABANGAN"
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
      "Myta Mignonette C. Alquizar"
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
    intro: "We kindly encourage our guests to wear these colors for our special day. Note: Please refrain from wearing white as it's traditionally reserved for the bride.",
    motifLabel: "MOTIF",
    motif: "NAVY BLUE & BLUSH PINK",
    swatches: ["#D8E5F6", "#A4B4CE", "#DCEDFD", "#AEC6E6", "#B4D0F5"],
    dressCode: {
      title: "Formal Attire",
      formality: "",
      groups: [
        { title: "Principal Sponsors",
          figure: "dress-principal-sponsors.webp?v=4", figureW: 88, figureH: 116,
          figureAlt: "Illustration: a gentleman in a barong and black slacks, a lady in a long champagne gown",
          lines: [
            { label: "Gentlemen", text: "Barong and Black Slacks" },
            { label: "Ladies", text: "Long Gown in Champagne / Beige" }
          ] },
        { title: "Secondary Sponsors",
          figure: "dress-secondary-sponsors.webp?v=4", figureW: 118, figureH: 111,
          figureAlt: "Illustration: a gentleman in a barong and black slacks, a lady in a long blue gray gown",
          lines: [
            { label: "Gentlemen", text: "Barong and Black Slacks" },
            { label: "Ladies", text: "Long Gown in Blue Gray / Silver Gray" }
          ] },
        { title: "Guests",
          figure: "dress-guests.webp?v=4", figureW: 149, figureH: 120,
          figureAlt: "Illustration: two ladies in pale blue dresses and two gentlemen in blue shirts and black slacks",
          lines: [
            { label: "Attire", text: "Formal or Semi-Formal Attire" }
          ] }
      ],
      note: ""
    },
    gifts: {
      title: "A Note on Gifts",
      text: "Your presence at our wedding is the greatest gift we could ever receive. However, should you wish to bless us with a gift, a monetary contribution toward our future together would be sincerely appreciated."
    },
    /* Gift QR codes. Each is the artwork as supplied, displayed at ~200 CSS px,
       with a one-word label and nothing transcribed from the codes. */
    giftQrs: [
      { label: "Wise", src: "gift-qr-wise.webp", w: 380, h: 380,
        alt: "QR code for a gift through Wise",
        saveName: "Wise-QR-Emil-and-Shannen.webp" },
      { label: "BPI", src: "gift-qr-bpi.webp", w: 380, h: 380,
        alt: "QR code for a gift through BPI",
        saveName: "BPI-QR-Emil-and-Shannen.webp" }
    ],
    timelineLabel: "Timeline",
    timeline: [
      { label: "CEREMONY", icon: "rings" },
      { label: "PHOTOS", icon: "camera" },
      { label: "PICA-PICA", icon: "snack" },
      { label: "LUNCH", icon: "plate" },
      { label: "PARTY / MUSIC", icon: "music" }
    ]
  },

  /* FAQ — confirmed facts only, worded from what the invitation and this
     page already state. No arrival time, no parking, no transport, and no
     plus-one rule beyond what the RSVP form itself enforces. */
  faq: [
    { q: "When and where is the ceremony?",
      a: "Saturday, January 9, 2027 at nine o'clock in the morning, at San Carlos Borromeo Cathedral Parish, San Carlos City, Negros Occidental." },
    { q: "What time should guests arrive?",
      a: "Around 9:00 AM, when the ceremony begins." },
    { q: "Where is the reception?",
      a: "At 10.9 Restobar, San Carlos City, immediately after the ceremony." },
    { q: "Is the reception indoors?",
      a: "The reception is indoors, and the weather should be great." },
    { q: "What should I wear?",
      a: "We kindly ask our guests to wear formal or semi-formal attire in the blues of our motif, and to refrain from wearing white, as it is traditionally reserved for the bride." },
    { q: "Where can we park?",
      a: "Both San Carlos Borromeo Cathedral Parish and 10.9 Restobar have parking around the premises." },
    { q: "Is there transport to the reception?",
      a: "There is no shuttle between the cathedral and 10.9 Restobar." },
    { q: "When do I need to reply?",
      a: "On or before Sunday, December 27, 2026." },
    { q: "How do I reply?",
      a: "Tap Confirm your attendance in the RSVP section at the end of this page. One reply per household, please." },
    { q: "Can I change my reply?",
      a: "Yes. Open the form again from this page, or message us on Messenger." },
    { q: "My name is not in the RSVP list.",
      a: "Message us on Messenger or call 09764276176 and we will check our guest list for you." },
    { q: "Can I bring someone who was not invited?",
      a: "We can only accommodate the guests named on the invitation." },
    { q: "Are children invited?",
      a: "Yes, children who received an invitation are welcome." },
    { q: "Can I tell you about allergies or dietary needs?",
      a: "Yes. Please message us on Messenger and let us know." },
    { q: "Can we take photos?",
      a: "Yes, you are welcome to take photographs." },
    { q: "Will there be a photographer?",
      a: "Yes, and there will be QR codes at the reception so guests can share their own photos." },
    { q: "Are gifts expected?",
      a: "Your presence at our wedding is the greatest gift we could ever receive. Should you wish to bless us with a gift, a monetary contribution toward our future together would be sincerely appreciated." }
  ],

  closing: {
    line: "WE LOOK FORWARD TO CELEBRATING WITH YOU!",
    note: "Kindly confirm your attendance by reaching out to Emil on 09764276176.",
    subNote: ""
  }
};
