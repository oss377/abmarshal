export type Locale = "en" | "ar" | "fr";

export const LOCALES: { code: Locale; label: string; flag: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "English", flag: "🇬🇧", dir: "ltr" },
  { code: "ar", label: "العربية", flag: "🇦🇪", dir: "rtl" },
  { code: "fr", label: "Français", flag: "🇫🇷", dir: "ltr" },
];

type TranslationKeys = {
  nav: {
    home: string;
    cars: string;
    about: string;
    contact: string;
    login: string;
    register: string;
    account: string;
    admin: string;
    logout: string;
    whatsapp: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    exploreFleet: string;
    bookNow: string;
    pickupLocation: string;
    dropoffLocation: string;
    pickupDate: string;
    returnDate: string;
    selectLocation: string;
    searchCars: string;
  };
  stats: {
    vehicles: { value: string; label: string };
    customers: { value: string; label: string };
    support: { value: string; label: string };
    locations: { value: string; label: string };
  };
  categories: {
    sectionLabel: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    viewCars: string;
    economy: string;
    sedan: string;
    suv: string;
    luxury: string;
    sports: string;
    supercar: string;
    convertible: string;
    sevenSeater: string;
  };
  whyChoose: {
    sectionLabel: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    premiumFleet: { title: string; desc: string };
    transparentPricing: { title: string; desc: string };
    support247: { title: string; desc: string };
    flexibleRental: { title: string; desc: string };
    easyBooking: { title: string; desc: string };
    dubaiCoverage: { title: string; desc: string };
  };
  howItWorks: {
    sectionLabel: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    step1: { title: string; desc: string };
    step2: { title: string; desc: string };
    step3: { title: string; desc: string };
    step4: { title: string; desc: string };
  };
  locations: {
    sectionLabel: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
  };
  promo: {
    title: string;
    description: string;
    code: string;
    bookNow: string;
  };
  faq: {
    sectionLabel: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    q1: { question: string; answer: string };
    q2: { question: string; answer: string };
    q3: { question: string; answer: string };
    q4: { question: string; answer: string };
    q5: { question: string; answer: string };
  };
  cta: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    browseFleet: string;
    chatWhatsapp: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    rental: string;
    support: string;
    callUs: string;
    emailUs: string;
    location: string;
    workingHours: string;
    address: string;
    hours: string;
    copyright: string;
    premiumTag: string;
  };
  common: {
    learnMore: string;
    getStarted: string;
    viewAll: string;
    loading: string;
    darkMode: string;
    lightMode: string;
    language: string;
  };
  carCard: {
    featured: string;
    luxury: string;
    perDay: string;
    viewDetails: string;
    bookNow: string;
    transmission: string;
    fuelType: string;
    seats: string;
    horsepower: string;
  };
  adminSidebar: {
    dashboard: string;
    cars: string;
    bookings: string;
    customers: string;
    analytics: string;
    reviews: string;
    locations: string;
    promotions: string;
    content: string;
    settings: string;
    adminUser: string;
    logout: string;
  };
  auth: {
    welcomeBack: string;
    signInSubtitle: string;
    email: string;
    password: string;
    rememberMe: string;
    forgotPw: string;
    signingIn: string;
    signIn: string;
    noAccount: string;
    createOne: string;
    invalidEmail: string;
    wrongPassword: string;
    createAccount: string;
    joinSubtitle: string;
    fullName: string;
    confirmPassword: string;
    creating: string;
    createAccountBtn: string;
    hasAccount: string;
    signInLink: string;
    weak: string;
    fair: string;
    good: string;
    strong: string;
    forgotPassword: string;
    forgotSubtitle: string;
    resetLinkSent: string;
    sending: string;
    sendResetLink: string;
    backToLogin: string;
    checkEmail: string;
    checkEmailDesc: string;
    resendLink: string;
    phone: string;
    country: string;
    confirmPasswordPlaceholder: string;
    minChars: string;
    strength: string;
    agreeTerms: string;
    termsAndConditions: string;
    accountCreated: string;
    accountCreatedDesc: string;
    somethingWrong: string;
    resetLinkFailed: string;
    resetLinkFailedDesc: string;
    emailRequired: string;
    enterValidEmail: string;
    passwordRequired: string;
    passwordMinChars: string;
    fullNameRequired: string;
    phoneRequired: string;
    enterValidPhone: string;
    passwordMin8: string;
    passwordsNoMatch: string;
    mustAgree: string;
    enterPassword: string;
    yourPassword: string;
    passwordResetSuccess: string;
    accountProtected: string;
    accountProtectedDesc: string;
  };
  account: {
    welcome: string;
    overview: string;
    myBookings: string;
    profile: string;
    settings: string;
    totalSpent: string;
    totalBookings: string;
    activeBookings: string;
    completedBookings: string;
    recentBookings: string;
    viewAll: string;
    bookingRef: string;
    dates: string;
    status: string;
    amount: string;
    vehicle: string;
    noBookings: string;
    noBookingsDesc: string;
    all: string;
    active: string;
    completed: string;
    cancelled: string;
    upcoming: string;
    bookingDetails: string;
    rentalDetails: string;
    priceBreakdown: string;
    customerInfo: string;
    timeline: string;
    basePrice: string;
    extras: string;
    deliveryFee: string;
    discount: string;
    tax: string;
    total: string;
    cancelBooking: string;
    bookingCancelled: string;
    backToBookings: string;
    account: string;
    bookings: string;
    back: string;
    dailyRate: string;
    totalDuration: string;
    pickupDate: string;
    returnDate: string;
    pickupLocation: string;
    returnLocation: string;
    comprehensiveInsurance: string;
    keepBooking: string;
    yesCancelBooking: string;
    cancelConfirm: string;
    cancelWarning: string;
    cancelWarningDesc: string;
    refundNote: string;
    printDetails: string;
    contactWhatsApp: string;
    profileSettings: string;
    updateProfile: string;
    profileUpdated: string;
    welcomeBack: string;
    manageBookings: string;
    trackBookings: string;
    activeRental: string;
    seats: string;
    bookingConfirmed: string;
    bookingConfirmedDesc: string;
    vehiclePrepared: string;
    vehiclePreparedDesc: string;
    readyForPickup: string;
    readyForPickupDesc: string;
    pickedUp: string;
    pickedUpDesc: string;
    safetyNote: string;
    safetyNoteDesc: string;
  };
  about: {
    title: string;
    titleHighlight: string;
    since2015: string;
    subtitle: string;
    ourStory: string;
    howItAllBegan: string;
    storyPara1: string;
    storyPara2: string;
    storyPara3: string;
    storyPara4: string;
    nineYearsLabel: string;
    missionVision: string;
    ourMission: string;
    ourVision: string;
    missionText: string;
    visionText: string;
    whyChoose: string;
    whyChooseSubtitle: string;
    ourJourney: string;
    premiumFleet: string;
    fleetSubtitle: string;
    dubaiCoverage: string;
    coverageSubtitle: string;
    readyToExperience: string;
    readySubtitle: string;
    browseOurFleet: string;
    contactUs: string;
    values: { title: string; description: string }[];
    milestones: { year: string; title: string; description: string }[];
    fleetCategories: { title: string; count: string; desc: string }[];
    dubaiLocations: string[];
  };
  contact: {
    breadcrumbHome: string;
    breadcrumbContact: string;
    getInTouch: string;
    subtitle: string;
    sendMessage: string;
    sendMessageSubtitle: string;
    fullName: string;
    emailAddress: string;
    phoneNumber: string;
    subject: string;
    message: string;
    sendMsg: string;
    sending: string;
    placeholders: { name: string; email: string; phone: string; msg: string };
    contactLabels: { phone: string; whatsapp: string; email: string; address: string; hours: string };
    contactDesc: { callAnytime: string; quickWhatsapp: string; reply24h: string; visitBranch: string; includingHolidays: string };
    quickAnswers: string;
    viewAllFaqs: string;
    mapLabel: string;
    openMaps: string;
    subjectOptions: { booking: string; pricing: string; fleet: string; support: string; partnership: string; other: string };
    validation: { enterName: string; enterEmail: string; enterMessage: string; messageSent: string };
  };
  carsPage: {
    breadcrumbHome: string;
    breadcrumbFleet: string;
    fleetTitle: string;
    fleetSubtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    allBrands: string;
    allTransmissions: string;
    priceRange: string;
    min: string;
    max: string;
    clearFilters: string;
    activeFilters: string;
    showing: string;
    vehicle: string;
    vehicles: string;
    clearAll: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortYearDesc: string;
    sortNameAsc: string;
    noResults: string;
    noResultsDesc: string;
    previous: string;
    next: string;
    filters: string;
  };
  legal: {
    home: string;
    termsTitle: string;
    termsSubtitle: string;
    termsIntro: string;
    termsLastUpdated: string;
    termsContact: string;
    privacyTitle: string;
    privacySubtitle: string;
    privacyIntro: string;
    privacyLastUpdated: string;
    privacyUpdateNotice: string;
    rentalTitle: string;
    rentalSubtitle: string;
    rentalRequirementsIntro: string;
    rentalRequirementsTitle: string;
    rentalInsuranceTitle: string;
    rentalInsuranceSubtitle: string;
    rentalInsuranceIncluded: string;
    rentalMileageTitle: string;
    rentalMileageSubtitle: string;
    rentalFuelTitle: string;
    rentalFuelSubtitle: string;
    rentalAdditionalNotes: string;
    rentalQuestions: string;
    rentalContactTeam: string;
    cancellationTitle: string;
    cancellationSubtitle: string;
    cancellationTimeframesTitle: string;
    cancellationTimeframesSubtitle: string;
    cancellationNoShowTitle: string;
    cancellationNoShowDesc: string;
    cancellationNoShowImportant: string;
    cancellationEarlyTitle: string;
    cancellationEarlySubtitle: string;
    cancellationRefundTitle: string;
    cancellationRefundSubtitle: string;
    cancellationHowToTitle: string;
    cancellationHowToOnline: string;
    cancellationHowToPhone: string;
    cancellationHowToEmail: string;
    cancellationHowToWhatsApp: string;
    cancellationBrowseFleet: string;
    cancellationContactSupport: string;
    cancellationFee: string;
    cancellationRefund: string;
  };
  admin: {
    search: string;
    settings: string;
    logout: string;
    adminUser: string;
    adminEmail: string;
    dashboard: string;
    overview: string;
    lastUpdated: string;
    totalRevenue: string;
    totalBookings: string;
    totalCars: string;
    totalCustomers: string;
    activeRentals: string;
    recentBookings: string;
    topVehicles: string;
    byBookings: string;
    recentActivity: string;
    latestTransactions: string;
    viewAll: string;
    view: string;
    bookingId: string;
    customer: string;
    vehicle: string;
    dates: string;
    amount: string;
    status: string;
    actions: string;
    vsLastMonth: string;
    revenueOverview: string;
    monthlyBreakdown: string;
    monthlyRevenue: string;
    revenue: string;
    bookings: string;
    carManagement: string;
    fleetManage: string;
    addNewCar: string;
    searchPlaceholder: string;
    allCategories: string;
    allStatus: string;
    available: string;
    rented: string;
    maintenance: string;
    archived: string;
    nameAsc: string;
    nameDesc: string;
    priceLowHigh: string;
    priceHighLow: string;
    newest: string;
    oldest: string;
    noCarsFound: string;
    adjustFilters: string;
    basicInfo: string;
    pricing: string;
    specifications: string;
    features: string;
    images: string;
    brand: string;
    model: string;
    year: string;
    category: string;
    plateNumber: string;
    description: string;
    selectBrand: string;
    selectCategory: string;
    dailyPrice: string;
    weeklyPrice: string;
    monthlyPrice: string;
    securityDeposit: string;
    extraMileageFee: string;
    engine: string;
    horsepower: string;
    transmission: string;
    fuelType: string;
    seats: string;
    doors: string;
    driveType: string;
    mileage: string;
    bookingManagement: string;
    manageReservations: string;
    totalBookingsLabel: string;
    pending: string;
    completed: string;
    previous: string;
    next: string;
    customerManagement: string;
    manageAccounts: string;
    backToDashboard: string;
    disabled: string;
    active: string;
    contactInfo: string;
    accountDetails: string;
    licenseNo: string;
    address: string;
    joined: string;
    totalSpent: string;
    recentBookingHistory: string;
    sendEmail: string;
    disableAccount: string;
    enableAccount: string;
    analyticsDashboard: string;
    performanceInsights: string;
    dateRange: string;
    today: string;
    last7Days: string;
    last30Days: string;
    last3Months: string;
    last12Months: string;
    custom: string;
    avgBookingValue: string;
    occupancyRate: string;
    customerRetention: string;
    fromLastPeriod: string;
    revenueOverTime: string;
    vehicleUtilization: string;
    utilization: string;
    revenueByCategory: string;
    bookingStatusDistribution: string;
    customerGrowth: string;
    reviewManagement: string;
    manageReviews: string;
    totalReviews: string;
    pendingApproval: string;
    approved: string;
    rejected: string;
    noReviewsFound: string;
    reviewDetail: string;
    contentManagement: string;
    manageContent: string;
    testimonials: string;
    faqs: string;
    blogPosts: string;
    locationManagement: string;
    manageLocations: string;
    addLocation: string;
    delivery: string;
    promotionManagement: string;
    managePromotions: string;
    createPromotion: string;
    code: string;
    discount: string;
    minDays: string;
    usage: string;
    validity: string;
    type: string;
    percentage: string;
    fixed: string;
    deleteReview: string;
    deleteItem: string;
    deleteConfirmation: string;
    deleteLocation: string;
    deletePromotion: string;
    confirmAction: string;
    areYouSure: string;
    cannotUndo: string;
      saveChanges: string;
      exportReport: string;
    };
  checkout: {
    personalInfo: string;
    rentalDetails: string;
    paymentSummary: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    pickupDate: string;
    returnDate: string;
    pickupLocation: string;
    dropoffLocation: string;
    additionalServices: string;
    insurance: string;
    gps: string;
    childSeat: string;
    additionalDriver: string;
    subtotal: string;
    tax: string;
    total: string;
    promoCode: string;
    apply: string;
    promoApplied: string;
    confirmBooking: string;
    bookingConfirmed: string;
    bookingRef: string;
    termsAgree: string;
    bookingTitle: string;
    bookingSubtitle: string;
    rentalInfo: string;
    customerInfo: string;
    fullName: string;
    country: string;
    pickupTime: string;
    returnTime: string;
    duration: string;
    dailyRate: string;
    basePrice: string;
    services: string;
    deliveryFee: string;
    discount: string;
    securityDeposit: string;
    refundableDeposit: string;
    processingPayment: string;
    secureSsl: string;
    confirmAndPay: string;
    specialRequests: string;
    specialRequestsPlaceholder: string;
    bookingSummary: string;
    vehicle: string;
    totalPaid: string;
    confirmationEmail: string;
    backToHome: string;
    done: string;
    promoInvalid: string;
    promoSave: string;
    optionalServices: string;
    promoCodeSection: string;
  };
};

export const translations: Record<Locale, TranslationKeys> = {
  en: {
    nav: {
      home: "Home",
      cars: "Cars",
      about: "About",
      contact: "Contact",
      login: "Login",
      register: "Register",
      account: "My Account",
      admin: "Admin",
      logout: "Logout",
      whatsapp: "WhatsApp",
    },
    hero: {
      badge: "Premium Car Rental in Dubai",
      titleLine1: "Drive Dubai",
      titleLine2: "Your Way",
      subtitle:
        "Premium cars, flexible rentals, transparent pricing and exceptional service across Dubai.",
      exploreFleet: "Explore Our Fleet",
      bookNow: "Book Now",
      pickupLocation: "Pickup Location",
      dropoffLocation: "Drop-off Location",
      pickupDate: "Pickup Date",
      returnDate: "Return Date",
      selectLocation: "Select location",
      searchCars: "Search Cars",
    },
    stats: {
      vehicles: { value: "200+", label: "Premium Vehicles" },
      customers: { value: "10,000+", label: "Happy Customers" },
      support: { value: "24/7", label: "Customer Support" },
      locations: { value: "15+", label: "Dubai Locations" },
    },
    categories: {
      sectionLabel: "Our Fleet",
      title: "Explore Our",
      titleHighlight: "Car Categories",
      subtitle:
        "From budget-friendly economy cars to jaw-dropping supercars — find the perfect ride for every occasion.",
      viewCars: "View Cars",
      economy: "Economy",
      sedan: "Sedan",
      suv: "SUV",
      luxury: "Luxury",
      sports: "Sports",
      supercar: "Supercar",
      convertible: "Convertible",
      sevenSeater: "7-Seater",
    },
    whyChoose: {
      sectionLabel: "Why Us",
      title: "Why Choose",
      titleHighlight: "Lion Car Rental",
      subtitle:
        "We deliver an unmatched rental experience built on trust, quality, and convenience.",
      premiumFleet: {
        title: "Premium Fleet",
        desc: "Curated selection of luxury and performance vehicles",
      },
      transparentPricing: {
        title: "Transparent Pricing",
        desc: "No hidden fees, clear and competitive rates",
      },
      support247: {
        title: "24/7 Support",
        desc: "Round-the-clock customer assistance",
      },
      flexibleRental: {
        title: "Flexible Rental",
        desc: "Daily, weekly, and monthly options",
      },
      easyBooking: {
        title: "Easy Booking",
        desc: "Simple online reservation process",
      },
      dubaiCoverage: {
        title: "Dubai Coverage",
        desc: "Multiple pickup and delivery locations",
      },
    },
    howItWorks: {
      sectionLabel: "Simple Process",
      title: "How It",
      titleHighlight: "Works",
      subtitle:
        "Getting behind the wheel has never been easier. Four simple steps stand between you and the open road.",
      step1: { title: "Choose Your Car", desc: "Browse our premium fleet" },
      step2: { title: "Select Dates", desc: "Pick your rental period" },
      step3: { title: "Confirm Booking", desc: "Complete your reservation" },
      step4: { title: "Drive Dubai", desc: "Enjoy your ride" },
    },
    locations: {
      sectionLabel: "Locations",
      title: "Pickup Locations",
      titleHighlight: "in Dubai",
      subtitle:
        "Pick up your car at any of our conveniently located branches across Dubai.",
    },
    promo: {
      title: "First Rental? Get 10% Off",
      description: "Use code {code} at checkout and save on your first booking with Lion Car Rental.",
      code: "FIRST10",
      bookNow: "Book Now",
    },
    faq: {
      sectionLabel: "Support",
      title: "Frequently Asked",
      titleHighlight: "Questions",
      subtitle: "Everything you need to know before your rental begins.",
      q1: {
        question: "What documents do I need to rent a car?",
        answer:
          "You will need a valid driving license (international license if your home license is not in English or Arabic), a passport or Emirates ID for UAE residents, and a valid credit card in the primary driver's name. Tourists should also carry a copy of their visa or entry stamp.",
      },
      q2: {
        question: "What is the minimum age to rent?",
        answer:
          "The minimum age to rent a car in Dubai is 21 years old. Drivers between 21 and 25 may be subject to a young driver surcharge. For luxury and supercar categories, the minimum age is typically 25 years old.",
      },
      q3: {
        question: "Is insurance included?",
        answer:
          "Yes, all our rental vehicles come with comprehensive insurance as standard, covering third-party liability and collision damage. You can also upgrade to a zero-excess insurance package for complete peace of mind with no out-of-pocket costs in the event of damage.",
      },
      q4: {
        question: "Can I return the car at a different location?",
        answer:
          "Absolutely. We offer one-way rentals between any of our Dubai locations. Simply select your preferred drop-off point during the booking process. A small one-way fee may apply depending on the locations involved.",
      },
      q5: {
        question: "What happens if the car breaks down?",
        answer:
          "In the unlikely event of a breakdown, contact our 24/7 roadside assistance hotline immediately. We will arrange a replacement vehicle or on-site repair as quickly as possible — typically within 30 to 60 minutes anywhere in Dubai.",
      },
    },
    cta: {
      title: "Ready to Drive",
      titleHighlight: "Dubai?",
      subtitle:
        "Browse our fleet, pick your perfect car, and hit the streets of Dubai in style. Unbeatable prices, unmatched service.",
      browseFleet: "Browse Fleet",
      chatWhatsapp: "Chat on WhatsApp",
    },
    footer: {
      description:
        "Lion Car Rental is Dubai's premier destination for luxury and premium car rentals. Experience world-class vehicles, unmatched service, and the freedom to explore the UAE in style.",
      quickLinks: "Quick Links",
      rental: "Rental",
      support: "Support",
      callUs: "Call Us",
      emailUs: "Email Us",
      location: "Location",
      workingHours: "Working Hours",
      address: "Sheikh Zayed Road, Dubai, UAE",
      hours: "Open 24/7 — Every Day",
      copyright: "© 2026 Lion Car Rental. All rights reserved.",
      premiumTag: "Premium Car Rental in Dubai",
    },
    common: {
      learnMore: "Learn More",
      getStarted: "Get Started",
      viewAll: "View All",
      loading: "Loading...",
      darkMode: "Dark Mode",
      lightMode: "Light Mode",
      language: "Language",
    },
    carCard: {
      featured: "Featured",
      luxury: "Luxury",
      perDay: "/day",
      viewDetails: "View Details",
      bookNow: "Book Now",
      transmission: "Transmission",
      fuelType: "Fuel Type",
      seats: "Seats",
      horsepower: "Horsepower",
    },
    adminSidebar: {
      dashboard: "Dashboard",
      cars: "Cars",
      bookings: "Bookings",
      customers: "Customers",
      analytics: "Analytics",
      reviews: "Reviews",
      locations: "Locations",
      promotions: "Promotions",
      content: "Content",
      settings: "Settings",
      adminUser: "Admin User",
      logout: "Logout",
    },
    about: {
      title: "About",
      titleHighlight: "Lion Car Rental",
      since2015: "Since 2015",
      subtitle: "Dubai's premier car rental service — delivering luxury, performance, and reliability to drivers across the UAE.",
      ourStory: "Our",
      howItAllBegan: "How It All Began",
      storyPara1: "Lion Car Rental was founded in 2015 by a team of automotive enthusiasts who saw an opportunity to transform the car rental experience in Dubai. What started as a small fleet of luxury vehicles operating from a single office on Sheikh Zayed Road has grown into one of the most respected car rental companies in the UAE.",
      storyPara2: "Our founders understood that Dubai's diverse clientele — from business travelers and tourists to residents — deserved a rental service that combined premium vehicles with genuine hospitality and transparent pricing. That vision became the foundation of everything we do.",
      storyPara3: "Over the years, we've expanded our fleet to over 90 vehicles spanning economy, luxury, sports, and supercar categories. We've opened branches at key locations including Dubai Marina, Downtown Dubai, and Dubai International Airport, ensuring convenience at every touchpoint.",
      storyPara4: "Today, Lion Car Rental serves thousands of customers annually, and our commitment remains the same: deliver an exceptional driving experience with no compromises on quality, safety, or service.",
      nineYearsLabel: "Years of Excellence",
      missionVision: "Mission &",
      ourMission: "Our Mission",
      ourVision: "Our Vision",
      missionText: "To provide an unparalleled car rental experience in Dubai by combining a meticulously maintained fleet, transparent pricing, and personalized customer service. We strive to make every journey — whether for business, leisure, or adventure — seamless, enjoyable, and memorable.",
      visionText: "To be the most trusted and sought-after car rental brand in the UAE, recognized for our unwavering commitment to quality, innovation, and customer satisfaction. We envision a future where renting a car is effortless, sustainable, and tailored to every driver's unique needs.",
      whyChoose: "Why Choose",
      whyChooseSubtitle: "We go beyond simply handing over keys. Here's what sets us apart.",
      ourJourney: "Our",
      premiumFleet: "Our Premium Fleet",
      fleetSubtitle: "From everyday drives to extraordinary occasions, our fleet has something for everyone.",
      dubaiCoverage: "Dubai Coverage",
      coverageSubtitle: "With multiple locations across the city, we're always close by — whether you're at the airport, the marina, or downtown.",
      readyToExperience: "Ready to Experience",
      readySubtitle: "Browse our premium fleet and book your perfect car today. Transparent pricing, flexible terms, and exceptional service await.",
      browseOurFleet: "Browse Our Fleet",
      contactUs: "Contact Us",
      values: [
        { title: "Integrity", description: "No hidden fees, no surprises. What you see is what you pay — always." },
        { title: "Excellence", description: "We hold ourselves to the highest standards in vehicle quality, customer service, and operational efficiency." },
        { title: "Innovation", description: "From digital bookings to real-time support, we leverage technology to make your experience effortless." },
        { title: "Sustainability", description: "We are actively expanding our fleet to include hybrid and electric vehicles to reduce our environmental footprint." },
        { title: "Community", description: "Proud to employ locally and support Dubai's community through partnerships and sponsorships." },
        { title: "Safety", description: "Every vehicle undergoes rigorous safety checks. Your security on Dubai's roads is our non-negotiable priority." },
      ],
      milestones: [
        { year: "2015", title: "Founded", description: "Lion Car Rental launched with a fleet of 15 luxury vehicles and a commitment to redefining car rentals in Dubai." },
        { year: "2017", title: "Expansion", description: "Opened our second branch in Dubai Marina and expanded our fleet to 40+ vehicles." },
        { year: "2019", title: "Airport Operations", description: "Began official operations at Dubai International Airport (DXB), offering seamless terminal pickup and drop-off." },
        { year: "2021", title: "Electric Fleet", description: "Introduced Tesla and other electric vehicles into our fleet as part of our sustainability initiative." },
        { year: "2023", title: "10,000th Customer", description: "Celebrated serving our 10,000th satisfied customer — a milestone reflecting our growing trust in the market." },
        { year: "2024", title: "Supercar Collection", description: "Launched our exclusive supercar collection featuring Lamborghini, Ferrari, and McLaren models." },
      ],
      fleetCategories: [
        { title: "Economy & Sedans", count: "20+ Vehicles", desc: "Fuel-efficient and reliable — ideal for daily use and city commuting." },
        { title: "Luxury & SUVs", count: "25+ Vehicles", desc: "Premium comfort and commanding presence for business and leisure." },
        { title: "Sports & Supercars", count: "25+ Vehicles", desc: "Unleash the thrill with Lamborghini, Ferrari, Porsche, and McLaren." },
      ],
      dubaiLocations: ["Dubai Marina", "Downtown Dubai", "Dubai International Airport", "Business Bay", "Jumeirah Beach Residence", "Palm Jumeirah", "Deira", "Al Barsha", "Dubai Mall Area"],
    },
    contact: {
      breadcrumbHome: "Home",
      breadcrumbContact: "Contact Us",
      getInTouch: "Get In",
      subtitle: "Have a question or ready to book? We're here to help.",
      sendMessage: "Send Us a Message",
      sendMessageSubtitle: "Fill out the form below and our team will respond within 24 hours.",
      fullName: "Full Name",
      emailAddress: "Email Address",
      phoneNumber: "Phone Number",
      subject: "Subject",
      message: "Message",
      sendMsg: "Send Message",
      sending: "Sending...",
      placeholders: { name: "John Doe", email: "john@example.com", phone: "+971 50 XXX XXXX", msg: "Tell us how we can help you..." },
      contactLabels: { phone: "Phone", whatsapp: "WhatsApp", email: "Email", address: "Address", hours: "Business Hours" },
      contactDesc: { callAnytime: "Call us anytime", quickWhatsapp: "Quick responses on WhatsApp", reply24h: "We reply within 24 hours", visitBranch: "Visit our main branch", includingHolidays: "Including public holidays" },
      quickAnswers: "Quick Answers",
      viewAllFaqs: "View all FAQs →",
      mapLabel: "Google Maps — Sheikh Zayed Road, Dubai",
      openMaps: "Open in Google Maps",
      subjectOptions: { booking: "Booking Inquiry", pricing: "Pricing Question", fleet: "Fleet Information", support: "Customer Support", partnership: "Partnership", other: "Other" },
      validation: { enterName: "Please enter your name.", enterEmail: "Please enter a valid email address.", enterMessage: "Please enter a message.", messageSent: "Your message has been sent successfully! We'll get back to you shortly." },
    },
    carsPage: {
      breadcrumbHome: "Home",
      breadcrumbFleet: "Our Fleet",
      fleetTitle: "Our Premium Fleet",
      fleetSubtitle: "Explore our curated collection of luxury, sports, and premium vehicles available for rent across Dubai.",
      searchPlaceholder: "Search cars...",
      allCategories: "All Categories",
      allBrands: "All Brands",
      allTransmissions: "All Transmissions",
      priceRange: "Price Range (AED/day)",
      min: "Min",
      max: "Max",
      clearFilters: "Clear Filters",
      activeFilters: "Active Filters",
      showing: "Showing",
      vehicle: "vehicle",
      vehicles: "vehicles",
      clearAll: "clear all",
      sortFeatured: "Featured",
      sortPriceAsc: "Price: Low to High",
      sortPriceDesc: "Price: High to Low",
      sortYearDesc: "Year: Newest",
      sortNameAsc: "Name: A-Z",
      noResults: "No vehicles found",
      noResultsDesc: "Try adjusting your filters or search terms to find what you're looking for.",
      previous: "Previous",
      next: "Next",
      filters: "Filters",
    },
    auth: {
      welcomeBack: "Welcome Back",
      signInSubtitle: "Sign in to your Lion account",
      email: "Email",
      password: "Password",
      rememberMe: "Remember me",
      forgotPw: "Forgot password?",
      signingIn: "Signing In...",
      signIn: "Sign In",
      noAccount: "Don't have an account?",
      createOne: "Register",
      invalidEmail: "Enter a valid email address",
      wrongPassword: "Password must be at least 6 characters",
      createAccount: "Create Account",
      joinSubtitle: "Join Lion Car Rental today",
      fullName: "Full Name",
      confirmPassword: "Confirm Password",
      creating: "Creating Account...",
      createAccountBtn: "Create Account",
      hasAccount: "Already have an account?",
      signInLink: "Sign In",
      weak: "Weak",
      fair: "Fair",
      good: "Good",
      strong: "Strong",
      forgotPassword: "Forgot Password?",
      forgotSubtitle: "Enter your email and we'll send you a reset link",
      resetLinkSent: "Reset link sent! Check your inbox.",
      sending: "Sending...",
      sendResetLink: "Send Reset Link",
      backToLogin: "Back to Login",
      checkEmail: "Check Your Email",
      checkEmailDesc: "We've sent a password reset link to",
      resendLink: "Resend Link",
      phone: "Phone",
      country: "Country",
      confirmPasswordPlaceholder: "Re-enter your password",
      minChars: "Min. 8 characters",
      strength: "Strength",
      agreeTerms: "I agree to the",
      termsAndConditions: "Terms & Conditions",
      accountCreated: "Account created successfully! Please sign in.",
      accountCreatedDesc: "Account created successfully!",
      somethingWrong: "Something went wrong. Please try again.",
      resetLinkFailed: "Failed to send reset link. Try again.",
      resetLinkFailedDesc: "Failed to send reset link.",
      emailRequired: "Email is required",
      enterValidEmail: "Enter a valid email address",
      passwordRequired: "Password is required",
      passwordMinChars: "Password must be at least 6 characters",
      fullNameRequired: "Full name is required",
      phoneRequired: "Phone number is required",
      enterValidPhone: "Enter a valid phone number",
      passwordMin8: "Must be at least 8 characters",
      passwordsNoMatch: "Passwords do not match",
      mustAgree: "You must agree to the terms",
      enterPassword: "Enter your password",
      yourPassword: "your password",
      passwordResetSuccess: "Reset link sent! Check your inbox.",
      accountProtected: "Your booking is protected",
      accountProtectedDesc: "Your booking is protected with comprehensive insurance coverage. For any immediate assistance, contact our 24/7 support via WhatsApp.",
    },
    account: {
      welcome: "Welcome back",
      overview: "Overview",
      myBookings: "My Bookings",
      profile: "Profile",
      settings: "Settings",
      totalSpent: "Total Spent",
      totalBookings: "Total Bookings",
      activeBookings: "Active Rentals",
      completedBookings: "Upcoming",
      recentBookings: "Recent Bookings",
      viewAll: "View all",
      bookingRef: "Booking ID",
      dates: "Dates",
      status: "Status",
      amount: "Amount",
      vehicle: "Vehicle",
      noBookings: "No bookings found",
      noBookingsDesc: "You don't have any bookings in this category yet.",
      all: "All",
      active: "Active",
      completed: "Completed",
      cancelled: "Cancelled",
      upcoming: "Upcoming",
      bookingDetails: "Booking Details",
      rentalDetails: "Rental Details",
      priceBreakdown: "Price Breakdown",
      customerInfo: "Customer Information",
      timeline: "Booking Timeline",
      basePrice: "Base",
      extras: "Comprehensive Insurance",
      deliveryFee: "Delivery Fee",
      discount: "Discount",
      tax: "VAT (5%)",
      total: "Total",
      cancelBooking: "Cancel Booking",
      bookingCancelled: "Booking cancelled successfully. Refund will be processed within 5-7 business days.",
      backToBookings: "Bookings",
      account: "Account",
      bookings: "Bookings",
      back: "Back",
      dailyRate: "Daily Rate",
      totalDuration: "Total Duration",
      pickupDate: "Pickup Date",
      returnDate: "Return Date",
      pickupLocation: "Pickup Location",
      returnLocation: "Return Location",
      comprehensiveInsurance: "Comprehensive Insurance",
      keepBooking: "Keep Booking",
      yesCancelBooking: "Yes, Cancel Booking",
      cancelConfirm: "Are you sure you want to cancel booking",
      cancelWarning: "This action cannot be undone. A refund will be processed within 5-7 business days.",
      cancelWarningDesc: "A refund will be processed within 5-7 business days.",
      refundNote: "Your booking is protected with comprehensive insurance coverage. For any immediate assistance, contact our 24/7 support via WhatsApp.",
      printDetails: "Print Details",
      contactWhatsApp: "Contact via WhatsApp",
      profileSettings: "Profile Settings",
      updateProfile: "Update Profile",
      profileUpdated: "Profile updated successfully!",
      welcomeBack: "Welcome back",
      manageBookings: "Manage your bookings and account settings",
      trackBookings: "Track and manage all your car rental bookings",
      activeRental: "Active Rental",
      seats: "Seats",
      bookingConfirmed: "Booking Confirmed",
      bookingConfirmedDesc: "Your booking has been confirmed and payment received.",
      vehiclePrepared: "Vehicle Prepared",
      vehiclePreparedDesc: "Your vehicle has been prepared and inspected.",
      readyForPickup: "Ready for Pickup",
      readyForPickupDesc: "Vehicle is ready at Dubai Marina Office.",
      pickedUp: "Picked Up",
      pickedUpDesc: "Vehicle handed over. Enjoy your ride!",
      safetyNote: "Your booking is protected",
      safetyNoteDesc: "Your booking is protected with comprehensive insurance coverage. For any immediate assistance, contact our 24/7 support via WhatsApp.",
    },
    legal: {
      home: "Home",
      termsTitle: "Terms & Conditions",
      termsSubtitle: "Please read these terms and conditions carefully before using our services.",
      termsIntro: "These Terms and Conditions govern your use of Lion Car Rental's services, including vehicle rental, booking, and related services in Dubai, UAE. By accessing or using our services, you agree to be bound by these terms.",
      termsLastUpdated: "Last updated: January 2025",
      termsContact: "If you have any questions about these Terms and Conditions, please contact our team",
      privacyTitle: "Privacy Policy",
      privacySubtitle: "Your privacy is important to us. This policy explains how we collect, use, and protect your personal data.",
      privacyIntro: "This Privacy Policy describes how Lion Car Rental collects, uses, stores, and protects your personal information when you use our website, mobile application, or rental services. We are committed to safeguarding your privacy and ensuring transparency in our data practices.",
      privacyLastUpdated: "Last updated: January 2025",
      privacyUpdateNotice: "We may update this Privacy Policy periodically. Changes will be posted on this page with an updated revision date. We encourage you to review this policy regularly.",
      rentalTitle: "Rental Policy",
      rentalSubtitle: "Everything you need to know about renting a vehicle from Lion Car Rental in Dubai.",
      rentalRequirementsIntro: "To rent a vehicle from Lion Car Rental, you must meet the following requirements:",
      rentalRequirementsTitle: "Rental Requirements",
      rentalInsuranceTitle: "Insurance Coverage",
      rentalInsuranceSubtitle: "All our vehicles come with comprehensive insurance as standard. Here's what's included:",
      rentalInsuranceIncluded: "Insurance Coverage Includes",
      rentalMileageTitle: "Mileage Policy",
      rentalMileageSubtitle: "Our rental agreements include a generous mileage allowance based on your rental duration:",
      rentalFuelTitle: "Fuel Policy",
      rentalFuelSubtitle: "We follow a fair and transparent fuel policy to ensure you only pay for what you use:",
      rentalAdditionalNotes: "Additional Important Notes",
      rentalQuestions: "Questions about our rental policy?",
      rentalContactTeam: "Contact our team",
      cancellationTitle: "Cancellation Policy",
      cancellationSubtitle: "We understand that plans change. Our cancellation policy is designed to be fair and transparent.",
      cancellationTimeframesTitle: "Cancellation Timeframes",
      cancellationTimeframesSubtitle: "Our cancellation policy is based on when you cancel relative to your pickup time:",
      cancellationNoShowTitle: "No-Show Policy",
      cancellationNoShowDesc: "If you fail to arrive at the scheduled pickup time without prior notice, the following will apply:",
      cancellationNoShowImportant: "Important: No-shows are charged at 100% of the total booking value. To avoid no-show charges, please cancel or reschedule at least 2 hours before your pickup time.",
      cancellationEarlyTitle: "Early Return Policy",
      cancellationEarlySubtitle: "If you need to return the vehicle before the end of your rental period:",
      cancellationRefundTitle: "Refund Processing",
      cancellationRefundSubtitle: "All eligible refunds are processed according to the following timeline:",
      cancellationHowToTitle: "How to Cancel",
      cancellationHowToOnline: "Online: Log in to your account and manage your booking from the dashboard",
      cancellationHowToPhone: "Phone: Call our 24/7 booking line",
      cancellationHowToEmail: "Email: Send your cancellation request with your booking reference",
      cancellationHowToWhatsApp: "WhatsApp: Message us on WhatsApp for quick assistance",
      cancellationBrowseFleet: "Browse Fleet",
      cancellationContactSupport: "Contact Support",
      cancellationFee: "Cancellation Fee",
      cancellationRefund: "Refund",
    },
    admin: {
      search: "Search...",
      settings: "Settings",
      logout: "Logout",
      adminUser: "Admin User",
      adminEmail: "admin@lionrental.ae",
      dashboard: "Dashboard",
      overview: "Overview of your rental operations",
      lastUpdated: "Last updated",
      totalRevenue: "Total Revenue",
      totalBookings: "Total Bookings",
      totalCars: "Total Cars",
      totalCustomers: "Total Customers",
      activeRentals: "Active Rentals",
      recentBookings: "Recent Bookings",
      topVehicles: "Top Vehicles by Revenue",
      byBookings: "by bookings",
      recentActivity: "Recent Activity",
      latestTransactions: "Latest financial transactions",
      viewAll: "View All",
      view: "View",
      bookingId: "Booking ID",
      customer: "Customer",
      vehicle: "Vehicle",
      dates: "Dates",
      amount: "Amount",
      status: "Status",
      actions: "Actions",
      vsLastMonth: "vs last month",
      revenueOverview: "Revenue Overview",
      monthlyBreakdown: "Monthly breakdown of revenue and bookings",
      monthlyRevenue: "Monthly Revenue",
      revenue: "Revenue",
      bookings: "Bookings",
      carManagement: "Car Management",
      fleetManage: "Manage your vehicle fleet, pricing, and availability",
      addNewCar: "Add New Car",
      searchPlaceholder: "Search cars...",
      allCategories: "All Categories",
      allStatus: "All Status",
      available: "Available",
      rented: "Rented",
      maintenance: "Maintenance",
      archived: "Archived",
      nameAsc: "Name: A-Z",
      nameDesc: "Name: Z-A",
      priceLowHigh: "Price: Low to High",
      priceHighLow: "Price: High to Low",
      newest: "Newest First",
      oldest: "Oldest First",
      noCarsFound: "No cars found",
      adjustFilters: "Try adjusting your filters or search terms.",
      basicInfo: "Basic Information",
      pricing: "Pricing",
      specifications: "Specifications",
      features: "Features",
      images: "Images",
      brand: "Brand",
      model: "Model",
      year: "Year",
      category: "Category",
      plateNumber: "Plate Number",
      description: "Description",
      selectBrand: "Select brand",
      selectCategory: "Select category",
      dailyPrice: "Daily Price (AED)",
      weeklyPrice: "Weekly Price (AED)",
      monthlyPrice: "Monthly Price (AED)",
      securityDeposit: "Security Deposit (AED)",
      extraMileageFee: "Extra Mileage Fee (AED/km)",
      engine: "Engine",
      horsepower: "Horsepower",
      transmission: "Transmission",
      fuelType: "Fuel Type",
      seats: "Seats",
      doors: "Doors",
      driveType: "Drive Type",
      mileage: "Mileage",
      bookingManagement: "Booking Management",
      manageReservations: "View and manage all customer reservations",
      totalBookingsLabel: "Total Bookings",
      pending: "Pending",
      completed: "Completed",
      previous: "Previous",
      next: "Next",
      customerManagement: "Customer Management",
      manageAccounts: "View and manage customer accounts",
      backToDashboard: "Back to Dashboard",
      disabled: "Disabled",
      active: "Active",
      contactInfo: "Contact Information",
      accountDetails: "Account Details",
      licenseNo: "License No.",
      address: "Address",
      joined: "Joined",
      totalSpent: "Total Spent",
      recentBookingHistory: "Recent Booking History",
      sendEmail: "Send Email",
      disableAccount: "Disable Account",
      enableAccount: "Enable Account",
      analyticsDashboard: "Analytics Dashboard",
      performanceInsights: "Performance insights and metrics",
      dateRange: "Date Range",
      today: "Today",
      last7Days: "Last 7 Days",
      last30Days: "Last 30 Days",
      last3Months: "Last 3 Months",
      last12Months: "Last 12 Months",
      custom: "Custom",
      avgBookingValue: "Avg. Booking Value",
      occupancyRate: "Occupancy Rate",
      customerRetention: "Customer Retention",
      fromLastPeriod: "from last period",
      revenueOverTime: "Revenue Over Time",
      vehicleUtilization: "Vehicle Utilization",
      utilization: "Utilization",
      revenueByCategory: "Revenue by Category",
      bookingStatusDistribution: "Booking Status Distribution",
      customerGrowth: "Customer Growth",
      reviewManagement: "Review Management",
      manageReviews: "View and manage customer reviews",
      totalReviews: "Total Reviews",
      pendingApproval: "Pending Approval",
      approved: "Approved",
      rejected: "Rejected",
      noReviewsFound: "No reviews found",
      reviewDetail: "Review Detail",
      contentManagement: "Content Management",
      manageContent: "Manage website content, testimonials, and blog posts",
      testimonials: "Testimonials",
      faqs: "FAQs",
      blogPosts: "Blog Posts",
      locationManagement: "Location Management",
      manageLocations: "Manage pickup and delivery locations",
      addLocation: "Add Location",
      delivery: "Delivery",
      promotionManagement: "Promotion Management",
      managePromotions: "Manage discounts, offers, and promotional campaigns",
      createPromotion: "Create Promotion",
      code: "Code",
      discount: "Discount",
      minDays: "Min Days",
      usage: "Usage",
      validity: "Validity",
      type: "Type",
      percentage: "Percentage",
      fixed: "Fixed",
      deleteReview: "Delete Review",
      deleteItem: "Delete Item",
      deleteConfirmation: "Are you sure you want to delete this item? This action cannot be undone.",
      deleteLocation: "Delete Location",
      deletePromotion: "Delete Promotion",
      confirmAction: "Confirm Action",
      areYouSure: "Are you sure?",
      cannotUndo: "This action cannot be undone.",
      saveChanges: "Save Changes",
      exportReport: "Export Report",
    },
    checkout: {
      personalInfo: "Personal Information",
      rentalDetails: "Rental Details",
      paymentSummary: "Payment Summary",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      phone: "Phone",
      pickupDate: "Pickup Date",
      returnDate: "Return Date",
      pickupLocation: "Pickup Location",
      dropoffLocation: "Drop-off Location",
      additionalServices: "Additional Services",
      insurance: "Insurance Upgrade",
      gps: "GPS Navigation",
      childSeat: "Child Seat",
      additionalDriver: "Additional Driver",
      subtotal: "Subtotal",
      tax: "Tax (5%)",
      total: "Total",
      promoCode: "Promo Code",
      apply: "Apply",
      promoApplied: "Promo code applied!",
      confirmBooking: "Confirm Booking",
      bookingConfirmed: "Booking Confirmed!",
      bookingRef: "Booking Reference",
      termsAgree: "I agree to the",
      bookingTitle: "Complete Your",
      bookingSubtitle: "Fill in the details below to confirm your reservation",
      rentalInfo: "Rental Information",
      customerInfo: "Customer Information",
      fullName: "Full Name",
      country: "Country",
      pickupTime: "Pickup Time",
      returnTime: "Return Time",
      duration: "Duration",
      dailyRate: "Daily Rate",
      basePrice: "Base Price",
      services: "Services",
      deliveryFee: "Delivery Fee",
      discount: "Discount",
      securityDeposit: "Security Deposit",
      refundableDeposit: "refundable deposit",
      processingPayment: "Processing Payment...",
      secureSsl: "Secure 256-bit SSL encryption",
      confirmAndPay: "Confirm & Pay",
      specialRequests: "Special Requests",
      specialRequestsPlaceholder: "Any special requests or notes for your booking...",
      bookingSummary: "Booking Summary",
      vehicle: "Vehicle",
      totalPaid: "Total Paid",
      confirmationEmail: "A confirmation email has been sent to",
      backToHome: "Back to Home",
      done: "Done",
      promoInvalid: "Invalid promo code. Try LION10 or WELCOME50",
      promoSave: "Promo code applied! You save",
      optionalServices: "Optional Services",
      promoCodeSection: "Promo Code",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      cars: "السيارات",
      about: "من نحن",
      contact: "اتصل بنا",
      login: "تسجيل الدخول",
      register: "التسجيل",
      account: "حسابي",
      admin: "الإدارة",
      logout: "تسجيل الخروج",
      whatsapp: "واتساب",
    },
    hero: {
      badge: "تأجير سيارات فاخرة في دبي",
      titleLine1: "قُد في دبي",
      titleLine2: "بطريقتك",
      subtitle:
        "سيارات فاخرة، تأجير مرن، أسعار شفافة وخدمة استثنائية في جميع أنحاء دبي.",
      exploreFleet: "استكشف أسطولنا",
      bookNow: "احجز الآن",
      pickupLocation: "مكان الاستلام",
      dropoffLocation: "مكان التسليم",
      pickupDate: "تاريخ الاستلام",
      returnDate: "تاريخ الإرجاع",
      selectLocation: "اختر المكان",
      searchCars: "ابحث عن سيارات",
    },
    stats: {
      vehicles: { value: "+200", label: "سيارة فاخرة" },
      customers: { value: "+10,000", label: "عميل سعيد" },
      support: { value: "24/7", label: "دعم العملاء" },
      locations: { value: "+15", label: "موقع في دبي" },
    },
    categories: {
      sectionLabel: "أسطولنا",
      title: "استكشف",
      titleHighlight: "فئات السيارات",
      subtitle:
        "من السيارات الاقتصادية إلى فائقة الأداء — احصل على الرحلة المثالية لكل مناسبة.",
      viewCars: "عرض السيارات",
      economy: "اقتصادية",
      sedan: "سيدان",
      suv: "دفع رباعي",
      luxury: "فاخرة",
      sports: "رياضية",
      supercar: "فائقة",
      convertible: "مكشوفة",
      sevenSeater: "7 مقاعد",
    },
    whyChoose: {
      sectionLabel: "لماذا نحن",
      title: "لماذا تختار",
      titleHighlight: "ليون كار رنتل",
      subtitle:
        "نقدم تجربة تأجير لا مثيل لها مبنية على الثقة والجودة والراحة.",
      premiumFleet: {
        title: "أسطول فاخر",
        desc: "مجموعة مختارة من السيارات الفاخرة والرياضية",
      },
      transparentPricing: {
        title: "أسعار شفافة",
        desc: "بدون رسوم خفية، أسعار واضحة وتنافسية",
      },
      support247: {
        title: "دعم على مدار الساعة",
        desc: "مساعدة العملاء على مدار الساعة",
      },
      flexibleRental: {
        title: "تأجير مرن",
        desc: "خيارات يومية وأسبوعية وشهرية",
      },
      easyBooking: {
        title: "حجز سهل",
        desc: "عملية حجز إلكتروني بسيطة",
      },
      dubaiCoverage: {
        title: "تغطية دبي",
        desc: " Locations متعددة للاستلام والتسليم",
      },
    },
    howItWorks: {
      sectionLabel: "عملية بسيطة",
      title: "كيف",
      titleHighlight: "يعمل",
      subtitle:
        "لم يكن الحصول على المقود أسهل من أربع خطوات بسيطة تفصلك عن الطريق المفتوح.",
      step1: { title: "اختر سيارتك", desc: "تصفح أسطولنا الفاخر" },
      step2: { title: "اختر التواريخ", desc: "حدد فترة التأجير" },
      step3: { title: "أكمل الحجز", desc: "أكمل حجزك" },
      step4: { title: "قُد في دبي", desc: "استمتع برحلتك" },
    },
    locations: {
      sectionLabel: "المواقع",
      title: "مواقع",
      titleHighlight: "الاستلام في دبي",
      subtitle:
        "استلم سيارتك من أي من فروعنا المنتشرة في جميع أنحاء دبي.",
    },
    promo: {
      title: "أول تأجير؟ خصم 10%",
      description: "استخدم الكود {code} عند الدفع واحفظ على حجزك الأول مع ليون كار رنتل.",
      code: "FIRST10",
      bookNow: "احجز الآن",
    },
    faq: {
      sectionLabel: "الدعم",
      title: "الأسئلة",
      titleHighlight: "الشائعة",
      subtitle: "كل ما تحتاج معرفته قبل بدء التأجير.",
      q1: {
        question: "ما هي المستندات اللازمة لتأجير سيارة؟",
        answer:
          "ستحتاج إلى رخصة قيادة سارية (رخصة دولية إذا كانت رخصتك ليست باللغة الإنجليزية أو العربية)، جواز سفر أو هوية الإمارات ل residents الإمارات، وبطاقة ائتمان سارية باسم السائق الأساسي.",
      },
      q2: {
        question: "ما هو الحد الأدنى للعمر للتأجير؟",
        answer:
          "الحد الأدنى لتأجير سيارة في دبي هو 21 عاماً. قد يخضع السائقون بين 21 و25 عاماً لرسوم إضافية. للفئات الفاخرة والفائقة، الحد الأدنى عادة 25 عاماً.",
      },
      q3: {
        question: "هل التأمين مشمول؟",
        answer:
          "نعم، جميع سياراتنا تأتي مع تأمين شامل كمعيار، يغطي المسؤولية تجاه الأطراف الثالثة وأضرار التصادم. يمكنكalso الترقية إلى باقة تأمين بدون مسؤولية.",
      },
      q4: {
        question: "هل يمكنني إرجاع السيارة في موقع مختلف؟",
        answer:
          "بالتأكيد. نقدم تأجير اتجاه واحد بين أي من مواقعنا في دبي. فقط اختر نقطة التسليم المفضلة أثناء عملية الحجز.",
      },
      q5: {
        question: "ماذا يحدث إذا تعطلت السيارة؟",
        answer:
          "في حالة التعطل غير المتوقعة، اتصل بخط مساعدة الطريق على مدار الساعة فوراً. سنرتب سيارة بديلة أو إصلاح في الموقع بأسرع وقت ممكن.",
      },
    },
    cta: {
      title: "هل أنت مستعد للقيادة في",
      titleHighlight: "دبي؟",
      subtitle:
        "تصفح أسطولنا، اختر سيارتك المثالية، وانطلق في شوارع دبي بأناقة. أسعار لا تُقاوم، خدمة لا مثيل لها.",
      browseFleet: "تصفح الأسطول",
      chatWhatsapp: "تحدث على واتساب",
    },
    footer: {
      description:
        "ليون كار رنتل هي الوجهة الأولى في دبي لتأجير السيارات الفاخرة والفاخرة. استمتع بسيارات على مستوى عالمي، خدمة لا مثيل لها، وحرية استكشاف الإمارات بأناقة.",
      quickLinks: "روابط سريعة",
      rental: "التأجير",
      support: "الدعم",
      callUs: "اتصل بنا",
      emailUs: "راسلنا",
      location: "الموقع",
      workingHours: "ساعات العمل",
      address: "شارع الشيخ زايد، دبي، الإمارات",
      hours: "مفتوح 24/7 — كل يوم",
      copyright: "© 2026 ليون كار رنتل. جميع الحقوق محفوظة.",
      premiumTag: "تأجير سيارات فاخرة في دبي",
    },
    common: {
      learnMore: "اعرف المزيد",
      getStarted: "ابدأ الآن",
      viewAll: "عرض الكل",
      loading: "جاري التحميل...",
      darkMode: "الوضع الداكن",
      lightMode: "الوضع الفاتح",
      language: "اللغة",
    },
    carCard: {
      featured: "مميزة",
      luxury: "فاخرة",
      perDay: "/يوم",
      viewDetails: "عرض التفاصيل",
      bookNow: "احجز الآن",
      transmission: "ناقل الحركة",
      fuelType: "نوع الوقود",
      seats: "المقاعد",
      horsepower: "القوة الحصانية",
    },
    adminSidebar: {
      dashboard: "لوحة التحكم",
      cars: "السيارات",
      bookings: "الحجوزات",
      customers: "العملاء",
      analytics: "التحليلات",
      reviews: "التقييمات",
      locations: "المواقع",
      promotions: "العروض",
      content: "المحتوى",
      settings: "الإعدادات",
      adminUser: "المدير",
      logout: "تسجيل الخروج",
    },
    about: {
      title: "من نحن",
      titleHighlight: "ليون كار رنتل",
      since2015: "منذ 2015",
      subtitle: "خدمة تأجير السيارات الرائدة في دبي — نقدم الفخامة والأداء والموثوقية للسائقين في جميع أنحاء الإمارات.",
      ourStory: "قصتنا",
      howItAllBegan: "كيف بدأ كل شيء",
      storyPara1: "تأسست ليون كار رنتل في عام 2015 من قبل فريق من عشاق السيارات الذين رأوا فرصة لتحويل تجربة تأجير السيارات في دبي. بدأنا بأسطول صغير من السيارات الفاخرة يعمل من مكتب واحد على طريق الشيخ زايد، وكبرنا لتصبح واحدة من أكثر شركات تأجير السيارات احترامًا في الإمارات.",
      storyPara2: "فهم مؤسسونا أن عملاء دبي المتنوعين — من رجال الأعمال والسياح إلى السكان — يستحقون خدمة تأجير تجمع بين السيارات الفاخرة والضيافة الحقيقية والأسعار الشفافة. أصبحت تلك الرؤية أساس كل ما نفعله.",
      storyPara3: "على مر السنين، وسّعنا أسطولنا ليشمل أكثر من 90 سيارة تشمل فئات السيارات الاقتصادية والفاخرة والرياضية والفائقة. فتحنا فروعًا في مواقع رئيسية تشمل دبي مارينا ووسط دبي ومطار دبي الدولي.",
      storyPara4: "اليوم، تخدم ليون كار رنتل آلاف العملاء سنويًا، وتفعل التزامنا نفس الشيء: تقديم تجربة قيادة استثنائية دون المساس بالجودة أو السلامة أو الخدمة.",
      nineYearsLabel: "سنوات من التميز",
      missionVision: "المهمة &",
      ourMission: "مهمتنا",
      ourVision: "رؤيتنا",
      missionText: "تقديم تجربة تأجير سيارات لا مثيل لها في دبي من خلال دمج أسطول مصان بعناية، أسعار شفافة، وخدمة عملاء شخصية.",
      visionText: "أن نكون العلامة التجارية الأكثر ثقة وطلبًا لتأجير السيارات في الإمارات، معروفة بالتزامنا بالجودة والابتكار ورضا العملاء.",
      whyChoose: "لماذا تختار",
      whyChooseSubtitle: "نذهب أبعد من مجرد تسليم المفاتيح. إليك ما يميزنا.",
      ourJourney: "رحلة",
      premiumFleet: "أسطولنا الفاخر",
      fleetSubtitle: "من الرحلات اليومية إلى المناسبات الاستثنائية، أسطولنا لديه شيء للجميع.",
      dubaiCoverage: "تغطية دبي",
      coverageSubtitle: "بمواقع متعددة في جميع أنحاء المدينة، نحن دائمًا بالقرب — سواء كنت في المطار أو المارينا أو وسط المدينة.",
      readyToExperience: "مستعد للتجربة",
      readySubtitle: "تصفح أسطولنا الفاخر واحجز سيارتك المثالية اليوم. أسعار شفافة وشروط مرنة وخدمة استثنائية بانتظارك.",
      browseOurFleet: "تصفح الأسطول",
      contactUs: "اتصل بنا",
      values: [
        { title: "النزاهة", description: "بدون رسوم مخفية، بدون مفاجآت. ما تراه هو ما تدفعه — دائمًا." },
        { title: "التميز", description: "نضع أنفسنا على أعلى المعايير في جودة السيارة وخدمة العملاء والكفاءة التشغيلية." },
        { title: "الابتكار", description: "من الحجوزات الرقمية إلى الدعم الفوري، نستخدم التكنولوجيا لتجربة سلسة." },
        { title: "الاستدامة", description: "نعمل على توسيع أسطولنا ليشمل السيارات الهجينة والكهربائية لتقليل بصمتنا البيئية." },
        { title: "المجتمع", description: "فخورون بالتوظيف المحلي ودعم مجتمع دبي من خلال الشراكات والرعاية." },
        { title: "السلامة", description: "تتعرض كل سيارة لفحوصات سلامة صارمة. أمانك على طرق دبي هو أولويتنا المطلقة." },
      ],
      milestones: [
        { year: "2015", title: "التأسيس", description: "أطلقت ليون كار رنتل بأسطول من 15 سيارة فاخرة والالتزام بإعادة تعريف تأجير السيارات في دبي." },
        { year: "2017", title: "التوسع", description: "فتحنا فرعنا الثاني في دبي مارينا ووسّعنا أسطولنا إلى أكثر من 40 سيارة." },
        { year: "2019", title: "عمليات المطار", description: "بدأنا العمليات الرسمية في مطار دبي الدولي، مع خدمات استلام وتسليم سلسة." },
        { year: "2021", title: "الأسطول الكهربائي", description: "أدخلنا تسلا وسيارات كهربائية أخرى إلى أسطولنا كجزء من مبادرتنا المستدامة." },
        { year: "2023", title: "العميل رقم 10,000", description: "احتفلنا بخدمة عميلنا الراضي رقم 10,000 — مilestone يعكس ثقتنا المتنامية في السوق." },
        { year: "2024", title: "مجموعة السيارات الفائقة", description: "أطلقنا مجموعتنا الحصرية من السيارات الفائقة التي تضم موديلات لامبورغيني وفيراري وماكلارين." },
      ],
      fleetCategories: [
        { title: "اقتصادية وسيارات سيدان", count: "+20 سيارة", desc: "موفرة للوقود وموثوقة — مثالية للاستخدام اليومي والتنقل في المدينة." },
        { title: "فاخرة ودفع رباعي", count: "+25 سيارة", desc: "راحة فاخرة وحضور مهيب للأعمال والترفيه." },
        { title: "رياضية وسيارات فائقة", count: "+25 سيارة", desc: "أطلق العنان للإثارة مع لامبورغيني وفيراري وبورش وماكلارين." },
      ],
      dubaiLocations: ["دبي مارينا", "وسط دبي", "مطار دبي الدولي", "بيز باي", "جميرا بيتش ريزيدنس", "نخلة الجميرا", "ديرة", "البرشاء", "منطقة دبي مول"],
    },
    contact: {
      breadcrumbHome: "الرئيسية",
      breadcrumbContact: "اتصل بنا",
      getInTouch: "تواصل",
      subtitle: "هل لديك سؤال أو مستعد للحجز؟ نحن هنا للمساعدة.",
      sendMessage: "أرسل لنا رسالة",
      sendMessageSubtitle: "املأ النموذج أدناه وسيقوم فريقنا بالرد خلال 24 ساعة.",
      fullName: "الاسم الكامل",
      emailAddress: "البريد الإلكتروني",
      phoneNumber: "رقم الهاتف",
      subject: "الموضوع",
      message: "الرسالة",
      sendMsg: "إرسال الرسالة",
      sending: "جاري الإرسال...",
      placeholders: { name: "محمد أحمد", email: "john@example.com", phone: "+971 50 XXX XXXX", msg: "أخبرنا كيف يمكننا مساعدتك..." },
      contactLabels: { phone: "الهاتف", whatsapp: "واتساب", email: "البريد الإلكتروني", address: "العنوان", hours: "ساعات العمل" },
      contactDesc: { callAnytime: "اتصل بنا في أي وقت", quickWhatsapp: "ردود سريعة على واتساب", reply24h: "نرد خلال 24 ساعة", visitBranch: "زر فرعنا الرئيسي", includingHolidays: "بما في ذلك العطل العامة" },
      quickAnswers: "إجابات سريعة",
      viewAllFaqs: "عرض جميع الأسئلة الشائعة →",
      mapLabel: "خرائط جوجل — طريق الشيخ زايد، دبي",
      openMaps: "فتح في خرائط جوجل",
      subjectOptions: { booking: "استفسار حجز", pricing: "سؤال عن الأسعار", fleet: "معلومات الأسطول", support: "دعم العملاء", partnership: "شراكة", other: "أخرى" },
      validation: { enterName: "الرجاء إدخال اسمك.", enterEmail: "الرجاء إدخال بريد إلكتروني صالح.", enterMessage: "الرجاء إدخال رسالة.", messageSent: "تم إرسال رسالتك بنجاح! سنرد عليك قريبًا." },
    },
    carsPage: {
      breadcrumbHome: "الرئيسية",
      breadcrumbFleet: "أسطولنا",
      fleetTitle: "أسطولنا الفاخر",
      fleetSubtitle: "استكشف مجموعتنا المختارة من السيارات الفاخرة والرياضية والمميزة المتاحة للإيجار في جميع أنحاء دبي.",
      searchPlaceholder: "ابحث عن سيارات...",
      allCategories: "جميع الفئات",
      allBrands: "جميع العلامات التجارية",
      allTransmissions: "جميع أنواع ناقل الحركة",
      priceRange: "نطاق السعر (درهم/يوم)",
      min: "الحد الأدنى",
      max: "الحد الأقصى",
      clearFilters: "مسح الفلاتر",
      activeFilters: "الفلاتر النشطة",
      showing: "عرض",
      vehicle: "سيارة",
      vehicles: "سيارات",
      clearAll: "مسح الكل",
      sortFeatured: "المميزة",
      sortPriceAsc: "السعر: من الأقل إلى الأعلى",
      sortPriceDesc: "السعر: من الأعلى إلى الأقل",
      sortYearDesc: "السنة: الأحدث",
      sortNameAsc: "الاسم: أ-ي",
      noResults: "لم يتم العثور على سيارات",
      noResultsDesc: "حاول تعديل الفلاتر أو مصطلحات البحث للعثور على ما تبحث عنه.",
      previous: "السابق",
      next: "التالي",
      filters: "الفلاتر",
    },
    auth: {
      welcomeBack: "مرحباً بعودتك",
      signInSubtitle: "سجّل الدخول إلى حساب ليون",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      rememberMe: "تذكرني",
      forgotPw: "نسيت كلمة المرور؟",
      signingIn: "جاري تسجيل الدخول...",
      signIn: "تسجيل الدخول",
      noAccount: "ليس لديك حساب؟",
      createOne: "إنشاء حساب",
      invalidEmail: "أدخل بريداً إلكترونياً صالحاً",
      wrongPassword: "يجب أن تكون كلمة المرور 6 أحرف على الأقل",
      createAccount: "إنشاء حساب",
      joinSubtitle: "انضم إلى ليون كار رنتل اليوم",
      fullName: "الاسم الكامل",
      confirmPassword: "تأكيد كلمة المرور",
      creating: "جاري إنشاء الحساب...",
      createAccountBtn: "إنشاء حساب",
      hasAccount: "لديك حساب بالفعل؟",
      signInLink: "تسجيل الدخول",
      weak: "ضعيفة",
      fair: "مقبولة",
      good: "جيدة",
      strong: "قوية",
      forgotPassword: "نسيت كلمة المرور؟",
      forgotSubtitle: "أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين",
      resetLinkSent: "تم إرسال رابط إعادة التعيين! تحقق من بريدك.",
      sending: "جاري الإرسال...",
      sendResetLink: "إرسال رابط إعادة التعيين",
      backToLogin: "العودة لتسجيل الدخول",
      checkEmail: "تحقق من بريدك",
      checkEmailDesc: "لقد أرسلنا رابط إعادة تعيين كلمة المرور إلى",
      resendLink: "إعادة الإرسال",
      phone: "الهاتف",
      country: "الدولة",
      confirmPasswordPlaceholder: "أعد إدخال كلمة المرور",
      minChars: "8 أحرف كحد أدنى",
      strength: "القوة",
      agreeTerms: "أوافق على",
      termsAndConditions: "الشروط والأحكام",
      accountCreated: "تم إنشاء الحساب بنجاح! يرجى تسجيل الدخول.",
      accountCreatedDesc: "تم إنشاء الحساب بنجاح!",
      somethingWrong: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
      resetLinkFailed: "فشل إرسال رابط إعادة التعيين. حاول مرة أخرى.",
      resetLinkFailedDesc: "فشل إرسال رابط إعادة التعيين.",
      emailRequired: "البريد الإلكتروني مطلوب",
      enterValidEmail: "أدخل بريداً إلكترونياً صالحاً",
      passwordRequired: "كلمة المرور مطلوبة",
      passwordMinChars: "يجب أن تكون كلمة المرور 6 أحرف على الأقل",
      fullNameRequired: "الاسم الكامل مطلوب",
      phoneRequired: "رقم الهاتف مطلوب",
      enterValidPhone: "أدخل رقماً صالحاً",
      passwordMin8: "يجب أن يكون 8 أحرف على الأقل",
      passwordsNoMatch: "كلمتا المرور غير متطابقتين",
      mustAgree: "يجب الموافقة على الشروط",
      enterPassword: "أدخل كلمة المرور",
      yourPassword: "كلمة المرور",
      passwordResetSuccess: "تم إرسال رابط إعادة التعيين! تحقق من بريدك.",
      accountProtected: "حجزك محمي",
      accountProtectedDesc: "حجزك محمي بتأمين شامل. لأي مساعدة فورية، تواصل معنا عبر واتساب.",
    },
    account: {
      welcome: "مرحباً بعودتك",
      overview: "نظرة عامة",
      myBookings: "حجوزاتي",
      profile: "الملف الشخصي",
      settings: "الإعدادات",
      totalSpent: "إجمالي المصروفات",
      totalBookings: "إجمالي الحجوزات",
      activeBookings: "الإيجارات النشطة",
      completedBookings: "القادمة",
      recentBookings: "الحجوزات الأخيرة",
      viewAll: "عرض الكل",
      bookingRef: "رقم الحجز",
      dates: "التواريخ",
      status: "الحالة",
      amount: "المبلغ",
      vehicle: "السيارة",
      noBookings: "لم يتم العثور على حجوزات",
      noBookingsDesc: "ليس لديك حجوزات في هذا التصنيف بعد.",
      all: "الكل",
      active: "نشط",
      completed: "مكتمل",
      cancelled: "ملغي",
      upcoming: "قادم",
      bookingDetails: "تفاصيل الحجز",
      rentalDetails: "تفاصيل الإيجار",
      priceBreakdown: "تفصيل الأسعار",
      customerInfo: "معلومات العميل",
      timeline: "جدول الحجز",
      basePrice: "السعر الأساسي",
      extras: "التأمين الشامل",
      deliveryFee: "رسوم التوصيل",
      discount: "الخصم",
      tax: "ضريبة القيمة المضافة (5%)",
      total: "الإجمالي",
      cancelBooking: "إلغاء الحجز",
      bookingCancelled: "تم إلغاء الحجز بنجاح. ستتم المعالجة خلال 5-7 أيام عمل.",
      backToBookings: "الحجوزات",
      account: "الحساب",
      bookings: "الحجوزات",
      back: "رجوع",
      dailyRate: "السعر اليومي",
      totalDuration: "المدة الإجمالية",
      pickupDate: "تاريخ الاستلام",
      returnDate: "تاريخ الإرجاع",
      pickupLocation: "مكان الاستلام",
      returnLocation: "مكان الإرجاع",
      comprehensiveInsurance: "التأمين الشامل",
      keepBooking: "الإبقاء على الحجز",
      yesCancelBooking: "نعم، إلغاء الحجز",
      cancelConfirm: "هل أنت متأكد أنك تريد إلغاء الحجز",
      cancelWarning: "لا يمكن التراجع عن هذا الإجراء. ستتم المعالجة خلال 5-7 أيام عمل.",
      cancelWarningDesc: "ستتم المعالجة خلال 5-7 أيام عمل.",
      refundNote: "حجزك محمي بتأمين شامل. لأي مساعدة فورية، تواصل معنا عبر واتساب.",
      printDetails: "طباعة التفاصيل",
      contactWhatsApp: "تواصل عبر واتساب",
      profileSettings: "إعدادات الملف الشخصي",
      updateProfile: "تحديث الملف الشخصي",
      profileUpdated: "تم تحديث الملف الشخصي بنجاح!",
      welcomeBack: "مرحباً بعودتك",
      manageBookings: "إدارة حجوزاتك وإعدادات حسابك",
      trackBookings: "تتبع وإدارة جميع حجوزات سياراتك",
      activeRental: "إيجار نشط",
      seats: "مقاعد",
      bookingConfirmed: "تم تأكيد الحجز",
      bookingConfirmedDesc: "تم تأكيد حجزك واستلام الدفع.",
      vehiclePrepared: "تم تجهيز السيارة",
      vehiclePreparedDesc: "تم تجهيز السيارة وفحصها.",
      readyForPickup: "جاهزة للاستلام",
      readyForPickupDesc: "السيارة جاهزة في مكتب دبي مارينا.",
      pickedUp: "تم الاستلام",
      pickedUpDesc: "تم تسليم السيارة. استمتع برحلتك!",
      safetyNote: "حجزك محمي",
      safetyNoteDesc: "حجزك محمي بتأمين شامل. لأي مساعدة فورية، تواصل معنا عبر واتساب.",
    },
    legal: {
      home: "الرئيسية",
      termsTitle: "الشروط والأحكام",
      termsSubtitle: "يرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام خدماتنا.",
      termsIntro: "تحكم هذه الشروط والأحكام استخدامك لخدمات ليون كار رنتل، بما في ذلك تأجير السيارات والحجز والخدمات ذات الصلة في دبي، الإمارات العربية المتحدة. باستخدامك لخدماتنا، أنت توافق على الالتزام بهذه الشروط.",
      termsLastUpdated: "آخر تحديث: يناير 2025",
      termsContact: "إذا كان لديك أي أسئلة حول هذه الشروط والأحكام، يرجى الاتصال بفريقنا",
      privacyTitle: "سياسة الخصوصية",
      privacySubtitle: "خصوصيتك مهمة لنا. تشرح هذه السياسة كيف نجمع ونحمي بياناتك الشخصية.",
      privacyIntro: "تصف سياسة الخصوصية هذه كيفية قيام ليون كار رنتل بجمع واستخدام وحماية معلوماتك الشخصية عند استخدامك لموقعنا الإلكتروني أو تطبيقنا المحمول أو خدمات التأجير. نحن ملتزمون بحماية خصوصيتك وضمان الشفافية.",
      privacyLastUpdated: "آخر تحديث: يناير 2025",
      privacyUpdateNotice: "قد نقوم بتحديث سياسة الخصوصية هذه بشكل دوري. سيتم نشر التغييرات على هذه الصفحة مع تاريخ مراجعة محدث. نشجعك على مراجعة هذه السياسة بانتظام.",
      rentalTitle: "سياسة التأجير",
      rentalSubtitle: "كل ما تحتاج معرفته حول تأجير سيارة من ليون كار رنتل في دبي.",
      rentalRequirementsIntro: "لتأجير سيارة من ليون كار رنتل، يجب عليك تلبية المتطلبات التالية:",
      rentalRequirementsTitle: "متطلبات التأجير",
      rentalInsuranceTitle: "تغطية التأمين",
      rentalInsuranceSubtitle: "جميع سياراتنا تأتي مع تأمين شامل كمعيار. إليك ما هو مشمول:",
      rentalInsuranceIncluded: "تغطية التأمين تشمل",
      rentalMileageTitle: "سياسة المسافة",
      rentalMileageSubtitle: "تشمل اتفاقيات التأجير لدينا مسافة سخية بناءً على مدة التأجير:",
      rentalFuelTitle: "سياسة الوقود",
      rentalFuelSubtitle: "نتبع سياسة ووقود عادلة وشفافة لضمان دفعك فقط مقابل ما تستخدمه:",
      rentalAdditionalNotes: "ملاحظات مهمة إضافية",
      rentalQuestions: "أسئلة حول سياسة التأجير لدينا؟",
      rentalContactTeam: "اتصل بفريقنا",
      cancellationTitle: "سياسة الإلغاء",
      cancellationSubtitle: "نفهم أن الخطط تتغير. صممنا سياسة الإلغاء لتكون عادلة وشفافة.",
      cancellationTimeframesTitle: "أوقات الإلغاء",
      cancellationTimeframesSubtitle: "تستند سياسة الإلغاء لدينا إلى متى تلغي بالنسبة لوقت الاستلام:",
      cancellationNoShowTitle: "سياسة عدم الحضور",
      cancellationNoShowDesc: "إذا لم تتمكن من الوصول في موعد الاستلام المحدد دون إشعار مسبق، ستنطبق التالية:",
      cancellationNoShowImportant: "مهم: يتم تحصيل رسوم عدم الحضور بنسبة 100% من إجمالي قيمة الحجز. لتجنب رسوم عدم الحضور، يرجى الإلغاء أو إعادة الجدولة قبل ساعتين على الأقل من وقت الاستلام.",
      cancellationEarlyTitle: "سياسة الإرجاع المبكر",
      cancellationEarlySubtitle: "إذا كنت بحاجة إلى إعادة السيارة قبل نهاية فترة التأجير:",
      cancellationRefundTitle: "معالجة الاسترداد",
      cancellationRefundSubtitle: "تتم معالجة جميع الاستردادات المؤهلة وفقاً للجدول الزمني التالي:",
      cancellationHowToTitle: "كيفية الإلغاء",
      cancellationHowToOnline: "عبر الإنترنت: سجل الدخول إلى حسابك وأدر حجزك من لوحة التحكم",
      cancellationHowToPhone: "الهاتف: اتصل بخط الحجز على مدار الساعة",
      cancellationHowToEmail: "البريد الإلكتروني: أرسل طلب الإلغاء مع مرجع حجزك",
      cancellationHowToWhatsApp: "واتساب: أرسل لنا رسالة على واتساب للحصول على مساعدة سريعة",
      cancellationBrowseFleet: "تصفح الأسطول",
      cancellationContactSupport: "اتصل بالدعم",
      cancellationFee: "رسوم الإلغاء",
      cancellationRefund: "استرداد",
    },
    admin: {
      search: "بحث...",
      settings: "الإعدادات",
      logout: "تسجيل الخروج",
      adminUser: "مستخدم الإدارة",
      adminEmail: "admin@lionrental.ae",
      dashboard: "لوحة التحكم",
      overview: "نظرة عامة على عمليات التأجير",
      lastUpdated: "آخر تحديث",
      totalRevenue: "إجمالي الإيرادات",
      totalBookings: "إجمالي الحجوزات",
      totalCars: "إجمالي السيارات",
      totalCustomers: "إجمالي العملاء",
      activeRentals: "التأجيرات النشطة",
      recentBookings: "الحجوزات الأخيرة",
      topVehicles: "أعلى السيارات من حيث الإيرادات",
      byBookings: "بالحجوزات",
      recentActivity: "النشاط الأخير",
      latestTransactions: "أحدث المعاملات المالية",
      viewAll: "عرض الكل",
      view: "عرض",
      bookingId: "رقم الحجز",
      customer: "العميل",
      vehicle: "المركبة",
      dates: "التواريخ",
      amount: "المبلغ",
      status: "الحالة",
      actions: "الإجراءات",
      vsLastMonth: "مقارنة بالشهر الماضي",
      revenueOverview: "نظرة عامة على الإيرادات",
      monthlyBreakdown: "التفصيل الشهري للإيرادات والحجوزات",
      monthlyRevenue: "الإيرادات الشهرية",
      revenue: "الإيرادات",
      bookings: "الحجوزات",
      carManagement: "إدارة السيارات",
      fleetManage: "إدارة أسطول المركبات والتسعير والتوفر",
      addNewCar: "إضافة سيارة جديدة",
      searchPlaceholder: "بحث عن سيارات...",
      allCategories: "جميع الفئات",
      allStatus: "جميع الحالات",
      available: "متاح",
      rented: "مؤجر",
      maintenance: "صيانة",
      archived: "مؤرشف",
      nameAsc: "الاسم: أ-ي",
      nameDesc: "الاسم: ي-أ",
      priceLowHigh: "السعر: من الأقل إلى الأعلى",
      priceHighLow: "السعر: من الأعلى إلى الأقل",
      newest: "الأحدث أولاً",
      oldest: "الأقدم أولاً",
      noCarsFound: "لم يتم العثور على سيارات",
      adjustFilters: "حاول تعديل الفلاتر أو مصطلحات البحث.",
      basicInfo: "المعلومات الأساسية",
      pricing: "التسعير",
      specifications: "المواصفات",
      features: "الميزات",
      images: "الصور",
      brand: "العلامة التجارية",
      model: "الطراز",
      year: "السنة",
      category: "الفئة",
      plateNumber: "رقم اللوحة",
      description: "الوصف",
      selectBrand: "اختر العلامة التجارية",
      selectCategory: "اختر الفئة",
      dailyPrice: "السعر اليومي (درهم)",
      weeklyPrice: "السعر الأسبوعي (درهم)",
      monthlyPrice: "السعر الشهري (درهم)",
      securityDeposit: "الوديعة الأمنية (درهم)",
      extraMileageFee: "رسوم المسافة الإضافية (درهم/كم)",
      engine: "المحرك",
      horsepower: "الحصان",
      transmission: "ناقل الحركة",
      fuelType: "نوع الوقود",
      seats: "المقاعد",
      doors: "الأبواب",
      driveType: "نوع الدفع",
      mileage: "المسافة",
      bookingManagement: "إدارة الحجوزات",
      manageReservations: "عرض وإدارة حجوزات العملاء",
      totalBookingsLabel: "إجمالي الحجوزات",
      pending: "قيد الانتظار",
      completed: "مكتمل",
      previous: "السابق",
      next: "التالي",
      customerManagement: "إدارة العملاء",
      manageAccounts: "عرض وإدارة حسابات العملاء",
      backToDashboard: "العودة للوحة التحكم",
      disabled: "معطل",
      active: "نشط",
      contactInfo: "معلومات الاتصال",
      accountDetails: "تفاصيل الحساب",
      licenseNo: "رقم الرخصة",
      address: "العنوان",
      joined: "تاريخ الانضمام",
      totalSpent: "إجمالي الإنفاق",
      recentBookingHistory: "سجل الحجوزات الأخير",
      sendEmail: "إرسال بريد إلكتروني",
      disableAccount: "تعطيل الحساب",
      enableAccount: "تفعيل الحساب",
      analyticsDashboard: "لوحة التحليلات",
      performanceInsights: "رؤى ومقاييس الأداء",
      dateRange: "نطاق التاريخ",
      today: "اليوم",
      last7Days: "آخر 7 أيام",
      last30Days: "آخر 30 يوماً",
      last3Months: "آخر 3 أشهر",
      last12Months: "آخر 12 شهراً",
      custom: "مخصص",
      avgBookingValue: "متوسط قيمة الحجز",
      occupancyRate: "معدل الإشغال",
      customerRetention: "الاحتفاظ بالعملاء",
      fromLastPeriod: "من الفترة السابقة",
      revenueOverTime: "الإيرادات عبر الزمن",
      vehicleUtilization: "استخدام المركبات",
      utilization: "الاستخدام",
      revenueByCategory: "الإيرادات حسب الفئة",
      bookingStatusDistribution: "توزيع حالات الحجز",
      customerGrowth: "نمو العملاء",
      reviewManagement: "إدارة التقييمات",
      manageReviews: "عرض وإدارة تقييمات العملاء",
      totalReviews: "إجمالي التقييمات",
      pendingApproval: "قيد الموافقة",
      approved: "موافق عليه",
      rejected: "مرفوض",
      noReviewsFound: "لم يتم العثور على تقييمات",
      reviewDetail: "تفاصيل التقييم",
      contentManagement: "إدارة المحتوى",
      manageContent: "إدارة محتوى الموقع والشهادات والمقالات",
      testimonials: "الشهادات",
      faqs: "الأسئلة الشائعة",
      blogPosts: "المقالات",
      locationManagement: "إدارة المواقع",
      manageLocations: "إدارة مواقع الاستلام والتسليم",
      addLocation: "إضافة موقع",
      delivery: "التوصيل",
      promotionManagement: "إدارة العروض",
      managePromotions: "إدارة الخصومات والعروض الترويجية",
      createPromotion: "إنشاء عرض",
      code: "الكود",
      discount: "الخصم",
      minDays: "الحد الأدنى للأيام",
      usage: "الاستخدام",
      validity: "الصلاحية",
      type: "النوع",
      percentage: "نسبة مئوية",
      fixed: "ثابت",
      deleteReview: "حذف التقييم",
      deleteItem: "حذف العنصر",
      deleteConfirmation: "هل أنت متأكد من حذف هذا العنصر؟ لا يمكن التراجع عن هذا الإجراء.",
      deleteLocation: "حذف الموقع",
      deletePromotion: "حذف العرض",
      confirmAction: "تأكيد الإجراء",
      areYouSure: "هل أنت متأكد؟",
      cannotUndo: "لا يمكن التراجع عن هذا الإجراء.",
      saveChanges: "حفظ التغييرات",
      exportReport: "تصدير التقرير",
    },
    checkout: {
      personalInfo: "المعلومات الشخصية",
      rentalDetails: "تفاصيل الإيجار",
      paymentSummary: "ملخص الدفع",
      firstName: "الاسم الأول",
      lastName: "اسم العائلة",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      pickupDate: "تاريخ الاستلام",
      returnDate: "تاريخ الإرجاع",
      pickupLocation: "موقع الاستلام",
      dropoffLocation: "موقع الإرجاع",
      additionalServices: "خدمات إضافية",
      insurance: "ترقية التأمين",
      gps: "ملاحة GPS",
      childSeat: "مقعد الطفل",
      additionalDriver: "سائق إضافي",
      subtotal: "المجموع الفرعي",
      tax: "الضريبة (5%)",
      total: "المجموع",
      promoCode: "كود الخصم",
      apply: "تطبيق",
      promoApplied: "تم تطبيق كود الخصم!",
      confirmBooking: "تأكيد الحجز",
      bookingConfirmed: "تم تأكيد الحجز!",
      bookingRef: "مرجع الحجز",
      termsAgree: "أوافق على",
      bookingTitle: "أكمل حجزك",
      bookingSubtitle: "املأ التفاصيل أدناه لتأكيد حجزك",
      rentalInfo: "معلومات الإيجار",
      customerInfo: "معلومات العميل",
      fullName: "الاسم الكامل",
      country: "الدولة",
      pickupTime: "وقت الاستلام",
      returnTime: "وقت الإرجاع",
      duration: "المدة",
      dailyRate: "السعر اليومي",
      basePrice: "السعر الأساسي",
      services: "الخدمات",
      deliveryFee: "رسوم التوصيل",
      discount: "الخصم",
      securityDeposit: "الوديعة الأمنية",
      refundableDeposit: "وديعة قابلة للاسترداد",
      processingPayment: "جاري معالجة الدفع...",
      secureSsl: "تشفير SSL 256 بت آمن",
      confirmAndPay: "تأكيد والدفع",
      specialRequests: "طلبات خاصة",
      specialRequestsPlaceholder: "أي طلبات خاصة أو ملاحظات لحجزك...",
      bookingSummary: "ملخص الحجز",
      vehicle: "السيارة",
      totalPaid: "المجموع المدفوع",
      confirmationEmail: "تم إرسال بريد تأكيد إلى",
      backToHome: "العودة للرئيسية",
      done: "تم",
      promoInvalid: "كود خصم غير صالح. جرب LION10 أو WELCOME50",
      promoSave: "تم تطبيق كود الخصم! توفر",
      optionalServices: "خدمات اختيارية",
      promoCodeSection: "كود الخصم",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      cars: "Voitures",
      about: "À propos",
      contact: "Contact",
      login: "Connexion",
      register: "S'inscrire",
      account: "Mon Compte",
      admin: "Admin",
      logout: "Déconnexion",
      whatsapp: "WhatsApp",
    },
    hero: {
      badge: "Location de voitures premium à Dubaï",
      titleLine1: "Conduisez à Dubaï",
      titleLine2: "À votre façon",
      subtitle:
        "Voitures premium, locations flexibles, tarifs transparents et service exceptionnel à Dubaï.",
      exploreFleet: "Explorer Notre Flotte",
      bookNow: "Réserver",
      pickupLocation: "Lieu de prise en charge",
      dropoffLocation: "Lieu de restitution",
      pickupDate: "Date de prise en charge",
      returnDate: "Date de retour",
      selectLocation: "Choisir un lieu",
      searchCars: "Rechercher",
    },
    stats: {
      vehicles: { value: "200+", label: "Véhicules Premium" },
      customers: { value: "10 000+", label: "Clients Satisfaits" },
      support: { value: "24/7", label: "Support Client" },
      locations: { value: "15+", label: "Lieux à Dubaï" },
    },
    categories: {
      sectionLabel: "Notre Flotte",
      title: "Découvrez Nos",
      titleHighlight: "Catégories de Voitures",
      subtitle:
        "Des voitures économiques aux supercars époustouflantes — trouvez le véhicule idéal pour chaque occasion.",
      viewCars: "Voir les Voitures",
      economy: "Économique",
      sedan: "Berline",
      suv: "SUV",
      luxury: "Luxe",
      sports: "Sportive",
      supercar: "Supercar",
      convertible: "Cabriolet",
      sevenSeater: "7 Places",
    },
    whyChoose: {
      sectionLabel: "Pourquoi Nous",
      title: "Pourquoi Choisir",
      titleHighlight: "Lion Car Rental",
      subtitle:
        "Nous offrons une expérience de location inégalée basée sur la confiance, la qualité et la commodité.",
      premiumFleet: {
        title: "Flotte Premium",
        desc: "Sélection de véhicules de luxe et hautes performances",
      },
      transparentPricing: {
        title: "Tarifs Transparents",
        desc: "Pas de frais cachés, des tarifs clairs et compétitifs",
      },
      support247: {
        title: "Support 24/7",
        desc: "Assistance clientèle jour et nuit",
      },
      flexibleRental: {
        title: "Location Flexible",
        desc: "Options journalières, hebdomadaires et mensuelles",
      },
      easyBooking: {
        title: "Réservation Facile",
        desc: "Processus de réservation en ligne simple",
      },
      dubaiCoverage: {
        title: "Couverture Dubaï",
        desc: "Plusieurs points de prise en charge et de livraison",
      },
    },
    howItWorks: {
      sectionLabel: "Processus Simple",
      title: "Comment Ça",
      titleHighlight: "Marche",
      subtitle:
        "Prendre le volant n'a jamais été aussi simple. Quatre étapes vous séparent de la route.",
      step1: { title: "Choisissez Votre Voiture", desc: "Parcourez notre flotte" },
      step2: { title: "Sélectionnez les Dates", desc: "Choisissez votre période" },
      step3: { title: "Confirmez la Réservation", desc: "Complétez votre réservation" },
      step4: { title: "Conduisez à Dubaï", desc: "Profitez de votre trajet" },
    },
    locations: {
      sectionLabel: "Lieux",
      title: "Points de Prise en Charge",
      titleHighlight: "à Dubaï",
      subtitle:
        "Récupérez votre voiture dans l'une de nos agences réparties à travers Dubaï.",
    },
    promo: {
      title: "Première Location? -10%",
      description: "Utilisez le code {code} lors du paiement et économisez sur votre première réservation.",
      code: "FIRST10",
      bookNow: "Réserver",
    },
    faq: {
      sectionLabel: "Support",
      title: "Questions",
      titleHighlight: "Fréquentes",
      subtitle: "Tout ce que vous devez savoir avant votre location.",
      q1: {
        question: "Quels documents faut-il pour louer une voiture?",
        answer:
          "Vous aurez besoin d'un permis de conduire valide (permis international si votre permis n'est pas en anglais ou en arabe), d'un passeport ou d'une carte d'identité Émirats pour les résidents, et d'une carte de crédit valide au nom du conducteur principal.",
      },
      q2: {
        question: "Quel est l'âge minimum pour louer?",
        answer:
          "L'âge minimum pour louer une voiture à Dubaï est de 21 ans. Les conducteurs entre 21 et 25 ans peuvent être soumis à un supplément. Pour les catégories luxe et supercar, l'âge minimum est généralement de 25 ans.",
      },
      q3: {
        question: "L'assurance est-elle incluse?",
        answer:
          "Oui, tous nos véhicules sont couverts par une assurance complète, couvrant la responsabilité civile et les dommages de collision. Vous pouvez également opter pour une assurance zéro excédent.",
      },
      q4: {
        question: "Puis-je rendre la voiture dans un autre lieu?",
        answer:
          "Absolument. Nous proposons des locations aller simple entre n'importe lequel de nos sites de Dubaï. Sélectionnez simplement votre point de restitution préféré lors de la réservation.",
      },
      q5: {
        question: "Qu'arrive-t-il en cas de panne?",
        answer:
          "En cas de panne, contactez immédiatement notre ligne d'assistance routière 24/7. Nous organiserons un véhicule de remplacement ou une réparation sur place dans les plus brefs délais.",
      },
    },
    cta: {
      title: "Prêt à Conduire à",
      titleHighlight: "Dubaï?",
      subtitle:
        "Parcourez notre flotte, choisissez votre voiture idéale et sillonnez les rues de Dubaï avec style. Prix imbattables, service inégalé.",
      browseFleet: "Voir la Flotte",
      chatWhatsapp: "Discuter sur WhatsApp",
    },
    footer: {
      description:
        "Lion Car Rental est la destination premium de Dubaï pour la location de voitures de luxe. Découvrez des véhicules de classe mondiale, un service inégalé et la liberté d'explorer les Émirats avec style.",
      quickLinks: "Liens Rapides",
      rental: "Location",
      support: "Support",
      callUs: "Appelez-nous",
      emailUs: "Écrivez-nous",
      location: "Adresse",
      workingHours: "Horaires",
      address: "Sheikh Zayed Road, Dubaï, EAU",
      hours: "Ouvert 24/7 — Tous les Jours",
      copyright: "© 2026 Lion Car Rental. Tous droits réservés.",
      premiumTag: "Location de voitures premium à Dubaï",
    },
    common: {
      learnMore: "En savoir plus",
      getStarted: "Commencer",
      viewAll: "Voir tout",
      loading: "Chargement...",
      darkMode: "Mode Sombre",
      lightMode: "Mode Clair",
      language: "Langue",
    },
    carCard: {
      featured: "En vedette",
      luxury: "Luxe",
      perDay: "/jour",
      viewDetails: "Voir les détails",
      bookNow: "Réserver",
      transmission: "Transmission",
      fuelType: "Carburant",
      seats: "Places",
      horsepower: "Puissance",
    },
    adminSidebar: {
      dashboard: "Tableau de bord",
      cars: "Voitures",
      bookings: "Réservations",
      customers: "Clients",
      analytics: "Analyses",
      reviews: "Avis",
      locations: "Emplacements",
      promotions: "Promotions",
      content: "Contenu",
      settings: "Paramètres",
      adminUser: "Administrateur",
      logout: "Déconnexion",
    },
    about: {
      title: "À propos",
      titleHighlight: "Lion Car Rental",
      since2015: "Depuis 2015",
      subtitle: "Le service de location de voitures premium de Dubaï — offrant luxe, performance et fiabilité aux conducteurs des Émirats.",
      ourStory: "Notre",
      howItAllBegan: "Comment Tout a Commencé",
      storyPara1: "Lion Car Rental a été fondée en 2015 par une équipe de passionnés d'automobiles qui ont vu une opportunité de transformer l'expérience de location de voitures à Dubaï. Ce qui a commencé comme une petite flotte de véhicules de luxe opérant depuis un seul bureau sur Sheikh Zayed Road est devenu l'une des entreprises de location les plus respectées des Émirats.",
      storyPara2: "Nos fondateurs ont compris que la clientèle diverse de Dubaï — des voyageurs d'affaires aux touristes en passant par les résidents — méritait un service combinant des véhicules premium, une hospitalité sincère et des prix transparents. Cette vision est devenue le fondement de tout ce que nous faisons.",
      storyPara3: "Au fil des années, nous avons élargi notre flotte à plus de 90 véhicules couvrant les catégories économique, luxe, sportive et supercar. Nous avons ouvert des agences dans des emplacements stratégiques incluant Dubaï Marina, Downtown Dubaï et l'Aéroport International de Dubaï.",
      storyPara4: "Aujourd'hui, Lion Car Rental dessert des milliers de clients chaque année, et notre engagement reste le même : offrir une expérience de conduite exceptionnelle sans compromis sur la qualité, la sécurité ou le service.",
      nineYearsLabel: "Années d'Excellence",
      missionVision: "Mission &",
      ourMission: "Notre Mission",
      ourVision: "Notre Vision",
      missionText: "Offrir une expérience de location de voitures inégalée à Dubaï en combinant une flotte méticuleusement entretenue, des prix transparents et un service client personnalisé.",
      visionText: "Devenir la marque de location de voitures la plus fiable et la plus prisée des Émirats, reconnue pour notre engagement envers la qualité, l'innovation et la satisfaction client.",
      whyChoose: "Pourquoi Choisir",
      whyChooseSubtitle: "Allons au-delà de la simple remise des clés. Voici ce qui nous distingue.",
      ourJourney: "Notre",
      premiumFleet: "Notre Flotte Premium",
      fleetSubtitle: "Des trajets quotidiens aux occasions extraordinaires, notre flotte a quelque chose pour tout le monde.",
      dubaiCoverage: "Couverture Dubaï",
      coverageSubtitle: "Avec plusieurs emplacements à travers la ville, nous sommes toujours proches — que vous soyez à l'aéroport, à la marina ou au centre-ville.",
      readyToExperience: "Prêt à Découvrir",
      readySubtitle: "Parcourez notre flotte premium et réservez votre voiture idéale aujourd'hui. Prix transparents, conditions flexibles et service exceptionnel vous attendent.",
      browseOurFleet: "Voir la Flotte",
      contactUs: "Contactez-nous",
      values: [
        { title: "Intégrité", description: "Pas de frais cachés, pas de surprises. Ce que vous voyez est ce que vous payez — toujours." },
        { title: "Excellence", description: "Nous nous engageons aux normes les plus élevées en matière de qualité véhicule, service client et efficacité opérationnelle." },
        { title: "Innovation", description: "Des réservations numériques au support en direct, nous exploitons la technologie pour rendre votre expérience sans effort." },
        { title: "Durabilité", description: "Nous élargissons activement notre flotte pour inclure des véhicules hybrides et électriques afin de réduire notre empreinte environnementale." },
        { title: "Communauté", description: "Fiers d'employer localement et de soutenir la communauté de Dubaï par des partenariats et des parrainages." },
        { title: "Sécurité", description: "Chaque véhicule subit des contrôles de sécurité rigoureux. Votre sécurité sur les routes de Dubaï est notre priorité absolue." },
      ],
      milestones: [
        { year: "2015", title: "Fondation", description: "Lion Car Rental a lancé avec une flotte de 15 véhicules de luxe et un engagement à redéfinir la location de voitures à Dubaï." },
        { year: "2017", title: "Expansion", description: "Ouverture de notre deuxième agence à Dubaï Marina et extension de notre flotte à plus de 40 véhicules." },
        { year: "2019", title: "Opérations Aéroport", description: "Début des opérations officielles à l'Aéroport International de Dubaï (DXB), offrant un transfert fluide." },
        { year: "2021", title: "Flotte Électrique", description: "Introduction de Tesla et d'autres véhicules électriques dans notre flotte dans le cadre de notre initiative de durabilité." },
        { year: "2023", title: "10 000ème Client", description: "Célébration de notre 10 000ème client satisfait — un jalon reflétant la confiance croissante du marché." },
        { year: "2024", title: "Collection Supercar", description: "Lancement de notre collection exclusive de supercars comprenant des modèles Lamborghini, Ferrari et McLaren." },
      ],
      fleetCategories: [
        { title: "Économique & Berlines", count: "20+ Véhicules", desc: "Économes en carburant et fiables — idéales pour un usage quotidien et les trajets urbains." },
        { title: "Luxe & SUV", count: "25+ Véhicules", desc: "Confort premium et présence imposante pour les affaires et les loisirs." },
        { title: "Sportive & Supercars", count: "25+ Véhicules", desc: "Libérez le frisson avec Lamborghini, Ferrari, Porsche et McLaren." },
      ],
      dubaiLocations: ["Dubaï Marina", "Downtown Dubaï", "Aéroport International de Dubaï", "Business Bay", "Jumeirah Beach Residence", "Palm Jumeirah", "Deira", "Al Barsha", "Zone Dubaï Mall"],
    },
    contact: {
      breadcrumbHome: "Accueil",
      breadcrumbContact: "Contact",
      getInTouch: "Contactez",
      subtitle: "Une question ou prêt à réserver ? Nous sommes là pour vous aider.",
      sendMessage: "Envoyez-nous un Message",
      sendMessageSubtitle: "Remplissez le formulaire ci-dessous et notre équipe vous répondra dans les 24 heures.",
      fullName: "Nom Complet",
      emailAddress: "Adresse Email",
      phoneNumber: "Numéro de Téléphone",
      subject: "Sujet",
      message: "Message",
      sendMsg: "Envoyer le Message",
      sending: "Envoi...",
      placeholders: { name: "Jean Dupont", email: "jean@exemple.com", phone: "+971 50 XXX XXXX", msg: "Dites-nous comment nous pouvons vous aider..." },
      contactLabels: { phone: "Téléphone", whatsapp: "WhatsApp", email: "Email", address: "Adresse", hours: "Horaires" },
      contactDesc: { callAnytime: "Appelez-nous à tout moment", quickWhatsapp: "Réponses rapides sur WhatsApp", reply24h: "Nous répondons dans les 24 heures", visitBranch: "Visitez notre agence principale", includingHolidays: "Y compris les jours fériés" },
      quickAnswers: "Réponses Rapides",
      viewAllFaqs: "Voir toutes les FAQ →",
      mapLabel: "Google Maps — Sheikh Zayed Road, Dubaï",
      openMaps: "Ouvrir dans Google Maps",
      subjectOptions: { booking: "Demande de Réservation", pricing: "Question sur les Tarifs", fleet: "Informations Flotte", support: "Support Client", partnership: "Partenariat", other: "Autre" },
      validation: { enterName: "Veuillez entrer votre nom.", enterEmail: "Veuillez entrer une adresse email valide.", enterMessage: "Veuillez entrer un message.", messageSent: "Votre message a été envoyé avec succès ! Nous vous répondrons rapidement." },
    },
    carsPage: {
      breadcrumbHome: "Accueil",
      breadcrumbFleet: "Notre Flotte",
      fleetTitle: "Notre Flotte Premium",
      fleetSubtitle: "Découvrez notre collection sélectionnée de véhicules de luxe, sportifs et premium disponibles à la location à travers Dubaï.",
      searchPlaceholder: "Rechercher des voitures...",
      allCategories: "Toutes les Catégories",
      allBrands: "Toutes les Marques",
      allTransmissions: "Toutes les Transmissions",
      priceRange: "Fourchette de Prix (AED/jour)",
      min: "Min",
      max: "Max",
      clearFilters: "Effacer les Filtres",
      activeFilters: "Filtres Actifs",
      showing: "Affichage de",
      vehicle: "véhicule",
      vehicles: "véhicules",
      clearAll: "tout effacer",
      sortFeatured: "En Vedette",
      sortPriceAsc: "Prix : Croissant",
      sortPriceDesc: "Prix : Décroissant",
      sortYearDesc: "Année : Plus Récent",
      sortNameAsc: "Nom : A-Z",
      noResults: "Aucun véhicule trouvé",
      noResultsDesc: "Essayez d'ajuster vos filtres ou termes de recherche pour trouver ce que vous cherchez.",
      previous: "Précédent",
      next: "Suivant",
      filters: "Filtres",
    },
    auth: {
      welcomeBack: "Bon Retour",
      signInSubtitle: "Connectez-vous à votre compte Lion",
      email: "E-mail",
      password: "Mot de passe",
      rememberMe: "Se souvenir de moi",
      forgotPw: "Mot de passe oublié ?",
      signingIn: "Connexion...",
      signIn: "Se Connecter",
      noAccount: "Pas encore de compte ?",
      createOne: "S'inscrire",
      invalidEmail: "Entrez une adresse e-mail valide",
      wrongPassword: "Le mot de passe doit contenir au moins 6 caractères",
      createAccount: "Créer un Compte",
      joinSubtitle: "Rejoignez Lion Car Rental aujourd'hui",
      fullName: "Nom Complet",
      confirmPassword: "Confirmer le Mot de Passe",
      creating: "Création du Compte...",
      createAccountBtn: "Créer un Compte",
      hasAccount: "Déjà un compte ?",
      signInLink: "Se Connecter",
      weak: "Faible",
      fair: "Passable",
      good: "Bon",
      strong: "Fort",
      forgotPassword: "Mot de Passe Oublié ?",
      forgotSubtitle: "Entrez votre e-mail et nous vous enverrons un lien de réinitialisation",
      resetLinkSent: "Lien envoyé ! Vérifiez votre boîte de réception.",
      sending: "Envoi...",
      sendResetLink: "Envoyer le Lien",
      backToLogin: "Retour à la Connexion",
      checkEmail: "Vérifiez Votre E-mail",
      checkEmailDesc: "Nous avons envoyé un lien de réinitialisation à",
      resendLink: "Renvoyer le Lien",
      phone: "Téléphone",
      country: "Pays",
      confirmPasswordPlaceholder: "Saisissez à nouveau votre mot de passe",
      minChars: "Min. 8 caractères",
      strength: "Force",
      agreeTerms: "J'accepte les",
      termsAndConditions: "Conditions Générales",
      accountCreated: "Compte créé avec succès ! Veuillez vous connecter.",
      accountCreatedDesc: "Compte créé avec succès !",
      somethingWrong: "Une erreur s'est produite. Veuillez réessayer.",
      resetLinkFailed: "Échec de l'envoi. Veuillez réessayer.",
      resetLinkFailedDesc: "Échec de l'envoi du lien.",
      emailRequired: "L'e-mail est requis",
      enterValidEmail: "Entrez une adresse e-mail valide",
      passwordRequired: "Le mot de passe est requis",
      passwordMinChars: "Le mot de passe doit contenir au moins 6 caractères",
      fullNameRequired: "Le nom complet est requis",
      phoneRequired: "Le numéro de téléphone est requis",
      enterValidPhone: "Entrez un numéro valide",
      passwordMin8: "Doit contenir au moins 8 caractères",
      passwordsNoMatch: "Les mots de passe ne correspondent pas",
      mustAgree: "Vous devez accepter les conditions",
      enterPassword: "Saisissez votre mot de passe",
      yourPassword: "votre mot de passe",
      passwordResetSuccess: "Lien envoyé ! Vérifiez votre boîte de réception.",
      accountProtected: "Votre réservation est protégée",
      accountProtectedDesc: "Votre réservation est protégée par une assurance complète. Pour toute assistance, contactez notre support 24/7 via WhatsApp.",
    },
    account: {
      welcome: "Bon retour",
      overview: "Aperçu",
      myBookings: "Mes Réservations",
      profile: "Profil",
      settings: "Paramètres",
      totalSpent: "Total Dépensé",
      totalBookings: "Total des Réservations",
      activeBookings: "Locations Actives",
      completedBookings: "À Venir",
      recentBookings: "Réservations Récentes",
      viewAll: "Voir tout",
      bookingRef: "N° de Réservation",
      dates: "Dates",
      status: "Statut",
      amount: "Montant",
      vehicle: "Véhicule",
      noBookings: "Aucune réservation trouvée",
      noBookingsDesc: "Vous n'avez pas encore de réservations dans cette catégorie.",
      all: "Toutes",
      active: "Active",
      completed: "Terminée",
      cancelled: "Annulée",
      upcoming: "À Venir",
      bookingDetails: "Détails de la Réservation",
      rentalDetails: "Détails de la Location",
      priceBreakdown: "Détail du Prix",
      customerInfo: "Informations Client",
      timeline: "Chronologie",
      basePrice: "Base",
      extras: "Assurance Complète",
      deliveryFee: "Frais de Livraison",
      discount: "Remise",
      tax: "TVA (5%)",
      total: "Total",
      cancelBooking: "Annuler la Réservation",
      bookingCancelled: "Réservation annulée. Le remboursement sera traité sous 5-7 jours ouvrés.",
      backToBookings: "Réservations",
      account: "Compte",
      bookings: "Réservations",
      back: "Retour",
      dailyRate: "Tarif Journalier",
      totalDuration: "Durée Totale",
      pickupDate: "Date de Prise en Charge",
      returnDate: "Date de Retour",
      pickupLocation: "Lieu de Prise en Charge",
      returnLocation: "Lieu de Retour",
      comprehensiveInsurance: "Assurance Complète",
      keepBooking: "Conserver la Réservation",
      yesCancelBooking: "Oui, Annuler",
      cancelConfirm: "Êtes-vous sûr de vouloir annuler la réservation",
      cancelWarning: "Cette action est irréversible. Le remboursement sera traité sous 5-7 jours ouvrés.",
      cancelWarningDesc: "Le remboursement sera traité sous 5-7 jours ouvrés.",
      refundNote: "Votre réservation est protégée par une assurance complète. Pour toute assistance, contactez notre support 24/7 via WhatsApp.",
      printDetails: "Imprimer les Détails",
      contactWhatsApp: "Contacter via WhatsApp",
      profileSettings: "Paramètres du Profil",
      updateProfile: "Mettre à Jour le Profil",
      profileUpdated: "Profil mis à jour avec succès !",
      welcomeBack: "Bon retour",
      manageBookings: "Gérez vos réservations et paramètres de compte",
      trackBookings: "Suivez et gérez toutes vos réservations",
      activeRental: "Location Active",
      seats: "Places",
      bookingConfirmed: "Réservation Confirmée",
      bookingConfirmedDesc: "Votre réservation a été confirmée et le paiement reçu.",
      vehiclePrepared: "Véhicule Préparé",
      vehiclePreparedDesc: "Votre véhicule a été préparé et inspecté.",
      readyForPickup: "Prêt pour la Prise en Charge",
      readyForPickupDesc: "Le véhicule est prêt au bureau de Dubai Marina.",
      pickedUp: "Pris en Charge",
      pickedUpDesc: "Véhicule remis. Profitez de votre trajet !",
      safetyNote: "Votre réservation est protégée",
      safetyNoteDesc: "Votre réservation est protégée par une assurance complète. Pour toute assistance, contactez notre support 24/7 via WhatsApp.",
    },
    legal: {
      home: "Accueil",
      termsTitle: "Conditions Générales",
      termsSubtitle: "Veuillez lire attentivement ces conditions générales avant d'utiliser nos services.",
      termsIntro: "Ces Conditions Générales régissent votre utilisation des services de Lion Car Rental, y compris la location de véhicules, les réservations et les services connexes à Dubaï, Émirats Arabes Unis. En accédant à nos services ou en les utilisant, vous acceptez d'être lié par ces conditions.",
      termsLastUpdated: "Dernière mise à jour : janvier 2025",
      termsContact: "Si vous avez des questions concernant ces Conditions Générales, veuillez contacter notre équipe",
      privacyTitle: "Politique de Confidentialité",
      privacySubtitle: "Votre vie privée est importante pour nous. Cette politique explique comment nous collectons, utilisons et protégeons vos données personnelles.",
      privacyIntro: "Cette Politique de Confidentialité décrit comment Lion Car Rental collecte, utilise, stocke et protège vos informations personnelles lorsque vous utilisez notre site web, application mobile ou services de location. Nous nous engageons à protéger votre vie privée et à assurer la transparence.",
      privacyLastUpdated: "Dernière mise à jour : janvier 2025",
      privacyUpdateNotice: "Nous pouvons mettre à jour cette Politique de Confidentialité périodiquement. Les modifications seront publiées sur cette page avec une date de révision mise à jour. Nous vous encourageons à revoir cette politique régulièrement.",
      rentalTitle: "Politique de Location",
      rentalSubtitle: "Tout ce que vous devez savoir sur la location d'un véhicule chez Lion Car Rental à Dubaï.",
      rentalRequirementsIntro: "Pour louer un véhicule chez Lion Car Rental, vous devez répondre aux exigences suivantes :",
      rentalRequirementsTitle: "Exigences de Location",
      rentalInsuranceTitle: "Couverture d'Assurance",
      rentalInsuranceSubtitle: "Tous nos véhicules sont livrés avec une assurance complète en standard. Voici ce qui est inclus :",
      rentalInsuranceIncluded: "Couverture d'assurance incluse",
      rentalMileageTitle: "Politique de Kilométrage",
      rentalMileageSubtitle: "Nos contrats de location incluent une allowance généreuse de kilométrage basée sur la durée de votre location :",
      rentalFuelTitle: "Politique de Carburant",
      rentalFuelSubtitle: "Nous suivons une politique de carburant équitable et transparente pour vous assurer de ne payer que ce que vous utilisez :",
      rentalAdditionalNotes: "Notes Importantes Supplémentaires",
      rentalQuestions: "Des questions sur notre politique de location ?",
      rentalContactTeam: "Contactez notre équipe",
      cancellationTitle: "Politique d'Annulation",
      cancellationSubtitle: "Nous comprenons que les plans changent. Notre politique d'annulation est conçue pour être équitable et transparente.",
      cancellationTimeframesTitle: "Délais d'Annulation",
      cancellationTimeframesSubtitle: "Notre politique d'annulation est basée sur le moment où vous annulez par rapport à votre heure de prise en charge :",
      cancellationNoShowTitle: "Politique de Non-Présentation",
      cancellationNoShowDesc: "Si vous ne vous présentez pas à l'heure de prise en charge prévue sans préavis, ce qui suit s'appliquera :",
      cancellationNoShowImportant: "Important : Les non-présentations sont facturées à 100% de la valeur totale de la réservation. Pour éviter les frais de non-présentation, veuillez annuler ou reprogrammer au moins 2 heures avant votre heure de prise en charge.",
      cancellationEarlyTitle: "Politique de Retour Anticipé",
      cancellationEarlySubtitle: "Si vous devez retourner le véhicule avant la fin de votre période de location :",
      cancellationRefundTitle: "Traitement des Remboursements",
      cancellationRefundSubtitle: "Tous les remboursements éligibles sont traités selon le calendrier suivant :",
      cancellationHowToTitle: "Comment Annuler",
      cancellationHowToOnline: "En ligne : Connectez-vous à votre compte et gérez votre réservation depuis le tableau de bord",
      cancellationHowToPhone: "Téléphone : Appelez notre ligne de réservation 24/7",
      cancellationHowToEmail: "Email : Envoyez votre demande d'annulation avec votre référence de réservation",
      cancellationHowToWhatsApp: "WhatsApp : Envoyez-nous un message sur WhatsApp pour une assistance rapide",
      cancellationBrowseFleet: "Parcourir la Flotte",
      cancellationContactSupport: "Contacter le Support",
      cancellationFee: "Frais d'Annulation",
      cancellationRefund: "Remboursement",
    },
    admin: {
      search: "Rechercher...",
      settings: "Paramètres",
      logout: "Déconnexion",
      adminUser: "Administrateur",
      adminEmail: "admin@lionrental.ae",
      dashboard: "Tableau de bord",
      overview: "Vue d'ensemble de vos opérations de location",
      lastUpdated: "Dernière mise à jour",
      totalRevenue: "Revenu Total",
      totalBookings: "Total des Réservations",
      totalCars: "Total des Véhicules",
      totalCustomers: "Total des Clients",
      activeRentals: "Locations Actives",
      recentBookings: "Réservations Récentes",
      topVehicles: "Meilleurs Véhicules par Revenu",
      byBookings: "par réservations",
      recentActivity: "Activité Récente",
      latestTransactions: "Dernières transactions financières",
      viewAll: "Voir Tout",
      view: "Voir",
      bookingId: "ID Réservation",
      customer: "Client",
      vehicle: "Véhicule",
      dates: "Dates",
      amount: "Montant",
      status: "Statut",
      actions: "Actions",
      vsLastMonth: "vs mois dernier",
      revenueOverview: "Aperçu des Revenus",
      monthlyBreakdown: "Répartition mensuelle des revenus et réservations",
      monthlyRevenue: "Revenu Mensuel",
      revenue: "Revenu",
      bookings: "Réservations",
      carManagement: "Gestion des Véhicules",
      fleetManage: "Gérez votre flotte, vos tarifs et vos disponibilités",
      addNewCar: "Ajouter un Véhicule",
      searchPlaceholder: "Rechercher des véhicules...",
      allCategories: "Toutes les Catégories",
      allStatus: "Tous les Statuts",
      available: "Disponible",
      rented: "Loué",
      maintenance: "Maintenance",
      archived: "Archivé",
      nameAsc: "Nom: A-Z",
      nameDesc: "Nom: Z-A",
      priceLowHigh: "Prix: Croissant",
      priceHighLow: "Prix: Décroissant",
      newest: "Plus Récent",
      oldest: "Plus Ancien",
      noCarsFound: "Aucun véhicule trouvé",
      adjustFilters: "Essayez d'ajuster vos filtres ou termes de recherche.",
      basicInfo: "Informations de Base",
      pricing: "Tarification",
      specifications: "Spécifications",
      features: "Caractéristiques",
      images: "Images",
      brand: "Marque",
      model: "Modèle",
      year: "Année",
      category: "Catégorie",
      plateNumber: "Numéro de Plaque",
      description: "Description",
      selectBrand: "Sélectionner la marque",
      selectCategory: "Sélectionner la catégorie",
      dailyPrice: "Prix Journalier (AED)",
      weeklyPrice: "Prix Hebdomadaire (AED)",
      monthlyPrice: "Prix Mensuel (AED)",
      securityDeposit: "Caution (AED)",
      extraMileageFee: "Frais Kilométrage Supplémentaire (AED/km)",
      engine: "Moteur",
      horsepower: "Chevaux",
      transmission: "Transmission",
      fuelType: "Type de Carburant",
      seats: "Places",
      doors: "Portes",
      driveType: "Type de Traction",
      mileage: "Kilométrage",
      bookingManagement: "Gestion des Réservations",
      manageReservations: "Voir et gérer toutes les réservations clients",
      totalBookingsLabel: "Total des Réservations",
      pending: "En attente",
      completed: "Terminé",
      previous: "Précédent",
      next: "Suivant",
      customerManagement: "Gestion des Clients",
      manageAccounts: "Voir et gérer les comptes clients",
      backToDashboard: "Retour au Tableau de bord",
      disabled: "Désactivé",
      active: "Actif",
      contactInfo: "Informations de Contact",
      accountDetails: "Détails du Compte",
      licenseNo: "N° Permis",
      address: "Adresse",
      joined: "Inscrit le",
      totalSpent: "Total Dépensé",
      recentBookingHistory: "Historique des Réservations Récentes",
      sendEmail: "Envoyer un Email",
      disableAccount: "Désactiver le Compte",
      enableAccount: "Activer le Compte",
      analyticsDashboard: "Tableau de Bord Analytique",
      performanceInsights: "Aperçus et métriques de performance",
      dateRange: "Période",
      today: "Aujourd'hui",
      last7Days: "7 Derniers Jours",
      last30Days: "30 Derniers Jours",
      last3Months: "3 Derniers Mois",
      last12Months: "12 Derniers Mois",
      custom: "Personnalisé",
      avgBookingValue: "Valeur Moy. Réservation",
      occupancyRate: "Taux d'Occupation",
      customerRetention: "Fidélisation Clients",
      fromLastPeriod: "de la période précédente",
      revenueOverTime: "Revenus dans le Temps",
      vehicleUtilization: "Utilisation des Véhicules",
      utilization: "Utilisation",
      revenueByCategory: "Revenus par Catégorie",
      bookingStatusDistribution: "Distribution des Statuts de Réservation",
      customerGrowth: "Croissance des Clients",
      reviewManagement: "Gestion des Avis",
      manageReviews: "Voir et gérer les avis clients",
      totalReviews: "Total des Avis",
      pendingApproval: "En Attente d'Approbation",
      approved: "Approuvé",
      rejected: "Rejeté",
      noReviewsFound: "Aucun avis trouvé",
      reviewDetail: "Détail de l'Avis",
      contentManagement: "Gestion du Contenu",
      manageContent: "Gérez le contenu du site, les témoignages et les articles",
      testimonials: "Témoignages",
      faqs: "FAQs",
      blogPosts: "Articles de Blog",
      locationManagement: "Gestion des Emplacements",
      manageLocations: "Gérez les lieux de prise en charge et de livraison",
      addLocation: "Ajouter un Emplacement",
      delivery: "Livraison",
      promotionManagement: "Gestion des Promotions",
      managePromotions: "Gérez les remises, offres et campagnes promotionnelles",
      createPromotion: "Créer une Promotion",
      code: "Code",
      discount: "Remise",
      minDays: "Jours Min",
      usage: "Utilisation",
      validity: "Validité",
      type: "Type",
      percentage: "Pourcentage",
      fixed: "Fixe",
      deleteReview: "Supprimer l'Avis",
      deleteItem: "Supprimer l'Élément",
      deleteConfirmation: "Êtes-vous sûr de vouloir supprimer cet élément ? Cette action est irréversible.",
      deleteLocation: "Supprimer l'Emplacement",
      deletePromotion: "Supprimer la Promotion",
      confirmAction: "Confirmer l'Action",
      areYouSure: "Êtes-vous sûr ?",
      cannotUndo: "Cette action est irréversible.",
      saveChanges: "Enregistrer les Modifications",
      exportReport: "Exporter le Rapport",
    },
    checkout: {
      personalInfo: "Informations Personnelles",
      rentalDetails: "Détails de la Location",
      paymentSummary: "Récapitulatif du Paiement",
      firstName: "Prénom",
      lastName: "Nom",
      email: "Email",
      phone: "Téléphone",
      pickupDate: "Date de Prise en Charge",
      returnDate: "Date de Retour",
      pickupLocation: "Lieu de Prise en Charge",
      dropoffLocation: "Lieu de Retour",
      additionalServices: "Services Supplémentaires",
      insurance: "Assurance Premium",
      gps: "Navigation GPS",
      childSeat: "Siège Enfant",
      additionalDriver: "Conducteur Supplémentaire",
      subtotal: "Sous-total",
      tax: "Taxe (5%)",
      total: "Total",
      promoCode: "Code Promo",
      apply: "Appliquer",
      promoApplied: "Code promo appliqué!",
      confirmBooking: "Confirmer la Réservation",
      bookingConfirmed: "Réservation Confirmée!",
      bookingRef: "Référence de Réservation",
      termsAgree: "J'accepte les",
      bookingTitle: "Finalisez Votre",
      bookingSubtitle: "Remplissez les détails ci-dessous pour confirmer votre réservation",
      rentalInfo: "Informations de Location",
      customerInfo: "Informations Client",
      fullName: "Nom Complet",
      country: "Pays",
      pickupTime: "Heure de Prise en Charge",
      returnTime: "Heure de Retour",
      duration: "Durée",
      dailyRate: "Tarif Journalier",
      basePrice: "Prix de Base",
      services: "Services",
      deliveryFee: "Frais de Livraison",
      discount: "Remise",
      securityDeposit: "Caution",
      refundableDeposit: "caution remboursable",
      processingPayment: "Traitement du Paiement...",
      secureSsl: "Chiffrement SSL 256 bits sécurisé",
      confirmAndPay: "Confirmer et Payer",
      specialRequests: "Demandes Spéciales",
      specialRequestsPlaceholder: "Toute demande spéciale ou note pour votre réservation...",
      bookingSummary: "Résumé de la Réservation",
      vehicle: "Véhicule",
      totalPaid: "Total Payé",
      confirmationEmail: "Un email de confirmation a été envoyé à",
      backToHome: "Retour à l'Accueil",
      done: "Terminé",
      promoInvalid: "Code promo invalide. Essayez LION10 ou WELCOME50",
      promoSave: "Code promo appliqué! Vous économisez",
      optionalServices: "Services Optionnels",
      promoCodeSection: "Code Promo",
    },
  },
};
