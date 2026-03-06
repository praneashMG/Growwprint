// 3D Printing Service Bureau Navigation Bar
// Navy blue background with electric cyan blue accents

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

navbar.innerHTML = `
<nav class="fixed top-0 left-0 w-full z-50 transition-all duration-300" style="background-color: #001f3f; border-bottom: 3px solid #00e5ff;">
  <div class="container mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16 md:h-20">

      <!-- Logo with 3D Printing Theme -->
      <a href="index.html" class="flex items-center space-x-2 rtl:space-x-reverse group">
        <span class="text-xl font-bold tracking-tight">
          <span class="text-white">Groww</span><span style="color: #00e5ff; font-weight: 700;">Print</span>
        </span>
      </a>

      <!-- Desktop Nav -->
      <div class="hidden xl:flex flex-1 justify-center space-x-1 rtl:space-x-reverse items-center">

        <!-- Home Dropdown -->
        <div class="relative">
          <button id="homeBtn" class="flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-300 hover:bg-cyan-light text-gray-100 group" style="color: #e2e8f0;">
            <span>Home</span>
            <i class="fas fa-chevron-down text-xs transition-transform duration-300 group-hover:rotate-180" style="color: #00e5ff;"></i>
          </button>
          <div id="homeMenu" class="hidden absolute mt-2 w-48 bg-white dark:bg-[#0e1e2f] rounded-xl shadow-lg py-2 z-50 transform transition-all duration-200 origin-top" style="border: 1px solid #00e5ff30;">
            <a href="index.html" class="home-link block px-4 py-3 transition-all duration-200 hover:pl-6" style="color: #1e293b; dark:color: #e2e8f0; hover:background: #00e5ff10; hover:color: #00e5ff;">Home 1</a>
            <a href="home2.html" class="home-link block px-4 py-3 transition-all duration-200 hover:pl-6" style="color: #1e293b; dark:color: #e2e8f0; hover:background: #00e5ff10; hover:color: #00e5ff;">Home 2</a>
          </div>
        </div>

        <a href="about.html" class="nav-link px-4 py-2 transition-all duration-300 hover:text-cyan text-gray-100 relative group" style="color: #e2e8f0;">
          About
          <span class="absolute bottom-0 left-1/2 w-0 h-0.5 group-hover:w-full group-hover:left-0 transition-all duration-300" style="background-color: #00e5ff;"></span>
        </a>
        <a href="services.html" class="nav-link px-4 py-2 transition-all duration-300 hover:text-cyan text-gray-100 relative group" style="color: #e2e8f0;">
          Services
          <span class="absolute bottom-0 left-1/2 w-0 h-0.5 group-hover:w-full group-hover:left-0 transition-all duration-300" style="background-color: #00e5ff;"></span>
        </a>
        <a href="industries.html" class="nav-link px-4 py-2 transition-all duration-300 hover:text-cyan text-gray-100 relative group" style="color: #e2e8f0;">
          Industries
          <span class="absolute bottom-0 left-1/2 w-0 h-0.5 group-hover:w-full group-hover:left-0 transition-all duration-300" style="background-color: #00e5ff;"></span>
        </a>
         <a href="pricing.html" class="nav-link px-4 py-2 transition-all duration-300 hover:text-cyan text-gray-100 relative group" style="color: #e2e8f0;">
          Pricing
          <span class="absolute bottom-0 left-1/2 w-0 h-0.5 group-hover:w-full group-hover:left-0 transition-all duration-300" style="background-color: #00e5ff;"></span>
        </a>
        <a href="contact.html" class="nav-link px-4 py-2 transition-all duration-300 hover:text-cyan text-gray-100 relative group" style="color: #e2e8f0;">
          Contact
          <span class="absolute bottom-0 left-1/2 w-0 h-0.5 group-hover:w-full group-hover:left-0 transition-all duration-300" style="background-color: #00e5ff;"></span>
        </a>

        <!-- Dashboard Dropdown -->
        <div class="relative">
          <button id="dashBtn" class="flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-300 hover:bg-cyan-light text-gray-100 group" style="color: #e2e8f0;">
            <span>Dashboard</span>
            <i class="fas fa-chevron-down text-xs transition-transform duration-300 group-hover:rotate-180" style="color: #00e5ff;"></i>
          </button>
          <div id="dashMenu" class="hidden absolute mt-2 w-48 bg-white dark:bg-[#0e1e2f] rounded-xl shadow-lg py-2 z-50 transform transition-all duration-200 origin-top" style="border: 1px solid #00e5ff30;">
            <a href="user.html" class="block px-4 py-3 transition-all duration-200 hover:pl-6" style="color: #1e293b; dark:color: #e2e8f0; hover:background: #00e5ff10; hover:color: #00e5ff;">User Dashboard</a>
            <a href="admin.html" class="block px-4 py-3 transition-all duration-200 hover:pl-6" style="color: #1e293b; dark:color: #e2e8f0; hover:background: #00e5ff10; hover:color: #00e5ff;">Admin Dashboard</a>
          </div>
        </div>

      </div>

      <!-- Right Controls - Desktop -->
      <div class="hidden xl:flex items-center space-x-3 rtl:space-x-reverse">
        
        <!-- RTL Toggle -->
        <button id="rtlToggle" class="px-3 py-1.5 text-sm font-medium rounded-lg border-2 transition-all duration-300 hover:scale-105" style="border-color: #00e5ff; color: #00e5ff; hover:background: #00e5ff10;">
          RTL
        </button>

        <!-- Dark Mode Toggle -->
        <button id="darkToggle" class="w-10 h-10 rounded-full hover:bg-cyan-light flex items-center justify-center transition-all duration-300" style="color: #00e5ff;">
          <i id="darkIcon" class="fas fa-moon text-lg"></i>
        </button>

        <!-- Desktop Login & Signup Buttons -->
      <a href="login.html"
   class="px-5 py-2.5 font-semibold rounded-lg transition-all duration-300
          bg-cyan-400 text-slate-900
          hover:bg-cyan-300 hover:scale-105 hover:shadow-lg">
  Login
</a>

       <a href="signup.html"
   class="px-5 py-2.5 font-medium rounded-lg border-2
          text-[#00e5ff] border-[#00e5ff]
          hover:bg-[#00e5ff] hover:text-[#0F172A]
          transition-all duration-300 hover:scale-105 hover:shadow-lg">
  Signup
</a>

        
      </div>

      <!-- Mobile Controls -->
      <div class="flex xl:hidden items-center space-x-2">
        
        <!-- Mobile Button with Hamburger/Close Icons -->
        <button id="mobileBtn" class="w-10 h-10 rounded-full hover:bg-cyan-light flex items-center justify-center transition-all duration-300" style="color: #00e5ff;">
          <i id="mobileIcon" class="fas fa-bars text-xl"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Menu - NO SCROLLING, all buttons in rows -->
    <div id="mobileMenu" class="xl:hidden hidden py-4 border-t transition-all duration-300" style="border-color: #00e5ff30;">
      
      <!-- Navigation Links -->
      <div class="space-y-1">
        
        <!-- Mobile Home Dropdown -->
        <div class="relative">
          <button id="mobileHomeBtn" class="w-full text-white flex items-center justify-between px-4 py-3 transition-all duration-300 rounded-xl hover:bg-cyan-light group" style="color: #e2e8f0;">
            <span class="flex items-center gap-3">
              Home
            </span>
            <i id="mobileHomeIcon" class="fas fa-chevron-down text-xs transition-all duration-300 group-hover:rotate-180" style="color: #00e5ff;"></i>
          </button>
          <div id="mobileHomeMenu" class="hidden mt-1 ml-8 w-full text-white rounded-xl py-1 space-y-1">
            <a href="index.html" class="home-link block px-4 py-2 transition-all duration-200 rounded-lg hover:pl-6" style="color: #e2e8f0; hover:background: #00e5ff10; hover:color: #00e5ff;">
              <i class="fas fa-angle-right w-4 inline-block mr-2 " style="color: #00e5ff;"></i>Home 1
            </a>
            <a href="home2.html" class="home-link block px-4 py-2 transition-all duration-200 rounded-lg hover:pl-6" style="color: #e2e8f0; hover:background: #00e5ff10; hover:color: #00e5ff;">
              <i class="fas fa-angle-right w-4 inline-block mr-2 " style="color: #00e5ff;"></i>Home 2
            </a>
          </div>
        </div>

        <!-- Regular Links with Icons -->
        <a href="about.html" class="flex items-center text-white gap-3 px-4 py-3 transition-all duration-300 rounded-xl hover:bg-cyan-light hover:pl-6 group">
          About
        </a>
        
        <a href="services.html" class="flex items-center text-white gap-3 px-4 py-3 transition-all duration-300 rounded-xl hover:bg-cyan-light hover:pl-6 group" >
          Services
        </a>
        
        <a href="industries.html" class="flex items-center text-white gap-3 px-4 py-3 transition-all duration-300 rounded-xl hover:bg-cyan-light hover:pl-6 group">
          Industries
        </a>
         <a href="pricing.html" class="flex items-center text-white gap-3 px-4 py-3 transition-all duration-300 rounded-xl hover:bg-cyan-light hover:pl-6 group">
          Pricing
        </a>
        
        <a href="contact.html" class="flex items-center text-white gap-3 px-4 py-3 transition-all duration-300 rounded-xl hover:bg-cyan-light hover:pl-6 group" >
          Contact
        </a>
        
        <!-- Mobile Dashboard Dropdown -->
        <div class="relative">
          <button id="mobileDashBtn" class="w-full text-white flex items-center justify-between px-4 py-3 transition-all duration-300 rounded-xl hover:bg-cyan-light group">
            <span class="flex items-center gap-3">
              Dashboard
            </span>
            <i id="mobileDashIcon" class="fas fa-chevron-down text-xs transition-all duration-300 group-hover:rotate-180" style="color: #00e5ff;"></i>
          </button>
          <div id="mobileDashMenu" class="hidden mt-1 ml-8 w-full text-white rounded-xl py-1 space-y-1">
            <a href="user.html" class="block px-4 py-2 transition-all duration-200 rounded-lg hover:pl-6" style="color: #e2e8f0; hover:background: #00e5ff10; hover:color: #00e5ff;">
              <i class="fas fa-angle-right w-4 inline-block mr-2 text-white" style="color: #00e5ff;"></i>User Dashboard
            </a>
            <a href="admin.html" class="block px-4 py-2 transition-all duration-200 rounded-lg hover:pl-6" style="color: #e2e8f0; hover:background: #00e5ff10; hover:color: #00e5ff;">
              <i class="fas fa-angle-right w-4 inline-block mr-2 text-white" style="color: #00e5ff;"></i>Admin Dashboard
            </a>
          </div>
        </div>
      </div>

      <!-- Mobile Action Buttons - ALL IN ROWS, NO SCROLLING -->
      <div class="mt-6 pt-4 border-t space-y-4" style="border-color: #00e5ff30;">
        
      <!-- Row 1: RTL and Dark Mode Toggles Side by Side -->
<div class="grid grid-cols-2 gap-3">

  <!-- Mobile RTL Toggle -->
  <button 
    id="mobileRtlToggle"
    class="flex items-center justify-center gap-2 px-3 py-3 rounded-xl border-2 text-sm transition-all duration-300 hover:bg-[#00e5ff10]"
    style="border-color:#00e5ff;color:#00e5ff;"
  >
    <i class="fas fa-exchange-alt"></i>
    <span class="rtl-text">RTL</span>
  </button>

  <!-- Mobile Dark Mode Toggle -->
  <button 
    id="mobileDarkToggle"
    class="flex items-center justify-center gap-2 px-3 py-3 rounded-xl border-2 text-sm transition-all duration-300 hover:bg-[#00e5ff10]"
    style="border-color:#00e5ff;color:#00e5ff;"
  >
    <i id="mobileDarkIcon" class="fas fa-moon"></i>
    <span class="dark-text">Dark</span>
  </button>

</div>


        <!-- Row 2: Login and Signup Buttons Side by Side -->
        <div class="grid grid-cols-2 gap-3">
              <a href="login.html"
   class="px-5 py-2.5 font-semibold rounded-lg text-center transition-all duration-300
          bg-cyan-400 text-slate-900
          hover:bg-cyan-300 hover:scale-105 hover:shadow-lg">
                      <i class="fas fa-sign-in-alt"></i>

  Login
</a>

       <a href="signup.html"
   class="px-5 py-2.5 font-medium text-center rounded-lg border-2
          text-[#00e5ff] border-[#00e5ff]
          hover:bg-[#00e5ff] hover:text-[#0F172A]
          transition-all duration-300 hover:scale-105 hover:shadow-lg">
                      <i class="fas fa-user-plus"></i>

  Signup
</a>
        
        </div>
      </div>
    </div>

  </div>
</nav>
`;

  /* ===============================
     ACTIVE NAV LINK HIGHLIGHT (Electric Cyan)
  =============================== */
  const currentPage = window.location.pathname.split("/").pop();
  console.log('Current page:', currentPage);

  const homeBtn = document.getElementById("homeBtn");
  const mobileHomeBtn = document.getElementById("mobileHomeBtn");
  const homeLinks = document.querySelectorAll(".home-link");
  const allNavLinks = document.querySelectorAll("a[href]");
  const navButtons = [homeBtn, mobileHomeBtn].filter(btn => btn);

  const homePages = ['', 'index.html', 'home.html', 'home1.html', 'home2.html', './', '/'];
  const isHomePageActive = homePages.includes(currentPage);

  allNavLinks.forEach(link => {
    link.classList.remove("active-link");
    link.style.removeProperty('color');
  });
  
  navButtons.forEach(btn => {
    if (btn) {
      btn.classList.remove("active-link");
      btn.style.removeProperty('color');
    }
  });

  if (isHomePageActive) {
    navButtons.forEach(btn => {
      if (btn) {
        btn.classList.add("active-link");
        btn.style.color = "#00e5ff";
      }
    });
  }

  homeLinks.forEach(link => {
    const href = link.getAttribute('href');
    
    if (href === currentPage || 
        (currentPage === '' && href === 'index.html') ||
        (currentPage === 'index.html' && href === 'index.html') ||
        (currentPage === 'home1.html' && href === 'index.html') ||
        (currentPage === 'home2.html' && href === 'home2.html')) {
      link.classList.add("active-link");
      link.style.color = "#00e5ff";
    }
  });

  allNavLinks.forEach(link => {
    if (link.querySelector('img') || link.querySelector('span')?.classList.contains('text-xl')) {
      return;
    }
    
    if (link.classList.contains('home-link')) return;
    
    const href = link.getAttribute('href');
    
    if (!href || homePages.includes(href)) return;
    
    if (href === currentPage) {
      link.classList.add("active-link");
      link.style.color = "#00e5ff";
    }
  });

  /* ===============================
     DESKTOP DROPDOWNS
  =============================== */
  const homeMenu = document.getElementById("homeMenu");
  const dashBtn = document.getElementById("dashBtn");
  const dashMenu = document.getElementById("dashMenu");

  homeBtn?.addEventListener("click", e => {
    e.stopPropagation();
    homeMenu?.classList.toggle("hidden");
    dashMenu?.classList.add("hidden");
  });

  dashBtn?.addEventListener("click", e => {
    e.stopPropagation();
    dashMenu?.classList.toggle("hidden");
    homeMenu?.classList.add("hidden");
  });

  /* ===============================
     MOBILE DROPDOWNS
  =============================== */
  const mobileHomeMenu = document.getElementById("mobileHomeMenu");
  const mobileHomeIcon = document.getElementById("mobileHomeIcon");
  const mobileDashMenu = document.getElementById("mobileDashMenu");
  const mobileDashIcon = document.getElementById("mobileDashIcon");

  mobileHomeBtn?.addEventListener("click", e => {
    e.stopPropagation();
    const isHidden = mobileHomeMenu?.classList.toggle("hidden");
    if (mobileHomeIcon) mobileHomeIcon.className = isHidden ? "fas fa-chevron-down text-xs" : "fas fa-chevron-up text-xs";
    mobileDashMenu?.classList.add("hidden");
    if (mobileDashIcon) mobileDashIcon.className = "fas fa-chevron-down text-xs";
  });

  mobileDashBtn?.addEventListener("click", e => {
    e.stopPropagation();
    const isHidden = mobileDashMenu?.classList.toggle("hidden");
    if (mobileDashIcon) mobileDashIcon.className = isHidden ? "fas fa-chevron-down text-xs" : "fas fa-chevron-up text-xs";
    mobileHomeMenu?.classList.add("hidden");
    if (mobileHomeIcon) mobileHomeIcon.className = "fas fa-chevron-down text-xs";
  });

  /* ===============================
     MOBILE MENU TOGGLE WITH CLOSE ICON
  =============================== */
  const mobileBtn = document.getElementById("mobileBtn");
  const mobileIcon = document.getElementById("mobileIcon");
  const mobileMenu = document.getElementById("mobileMenu");

  if (mobileBtn && mobileIcon && mobileMenu) {
    mobileBtn.addEventListener("click", function(e) {
      e.stopPropagation();
      mobileMenu.classList.toggle("hidden");
      
      // Toggle between hamburger and close icon
      if (mobileMenu.classList.contains("hidden")) {
        mobileIcon.className = "fas fa-bars text-xl";
      } else {
        mobileIcon.className = "fas fa-times text-xl";
        
        // Close all dropdowns when opening menu
        if (mobileHomeMenu) mobileHomeMenu.classList.add("hidden");
        if (mobileDashMenu) mobileDashMenu.classList.add("hidden");
        if (mobileHomeIcon) mobileHomeIcon.className = "fas fa-chevron-down text-xs";
        if (mobileDashIcon) mobileDashIcon.className = "fas fa-chevron-down text-xs";
      }
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", function(e) {
      if (!mobileMenu.classList.contains("hidden") && 
          !mobileBtn.contains(e.target) && 
          !mobileMenu.contains(e.target)) {
        
        mobileMenu.classList.add("hidden");
        if (mobileIcon) mobileIcon.className = "fas fa-bars text-xl";
        
        // Close all dropdowns
        if (mobileHomeMenu) mobileHomeMenu.classList.add("hidden");
        if (mobileDashMenu) mobileDashMenu.classList.add("hidden");
        if (mobileHomeIcon) mobileHomeIcon.className = "fas fa-chevron-down text-xs";
        if (mobileDashIcon) mobileDashIcon.className = "fas fa-chevron-down text-xs";
      }
    });

    // Handle window resize
    window.addEventListener("resize", function() {
      if (window.innerWidth >= 1280) { // xl breakpoint
        if (!mobileMenu.classList.contains("hidden")) {
          mobileMenu.classList.add("hidden");
          if (mobileIcon) mobileIcon.className = "fas fa-bars text-xl";
        }
      }
    });

    // Prevent menu from closing when clicking inside
    if (mobileMenu) {
      mobileMenu.addEventListener("click", function(e) {
        e.stopPropagation();
      });
    }
  }

  /* ===============================
     CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
  =============================== */
  document.addEventListener("click", () => {
    homeMenu?.classList.add("hidden");
    dashMenu?.classList.add("hidden");
  });
/* ===============================
   RTL MODE
=============================== */

const rtlToggle = document.getElementById("rtlToggle");
const mobileRtlToggle = document.getElementById("mobileRtlToggle");

function toggleRTL() {
  const isRTL = document.documentElement.dir === "rtl";

  document.documentElement.dir = isRTL ? "ltr" : "rtl";

  // Desktop Button
  if (rtlToggle) {
    rtlToggle.textContent = isRTL ? "RTL" : "LTR";
  }

  // Mobile Button
  const mobileRtlSpan = mobileRtlToggle?.querySelector(".rtl-text");
  if (mobileRtlSpan) {
    mobileRtlSpan.textContent = isRTL ? "RTL" : "LTR";
  }

  localStorage.setItem("printforge-rtl", !isRTL);
}

rtlToggle?.addEventListener("click", toggleRTL);
mobileRtlToggle?.addEventListener("click", toggleRTL);


// Load saved RTL preference
const savedRTL = localStorage.getItem("printforge-rtl") === "true";

if (savedRTL) {
  document.documentElement.dir = "rtl";

  if (rtlToggle) rtlToggle.textContent = "LTR";

  const mobileRtlSpan = mobileRtlToggle?.querySelector(".rtl-text");
  if (mobileRtlSpan) mobileRtlSpan.textContent = "LTR";
}



/* ===============================
   DARK MODE
=============================== */

const darkToggle = document.getElementById("darkToggle");
const mobileDarkToggle = document.getElementById("mobileDarkToggle");
const darkIcon = document.getElementById("darkIcon");
const mobileDarkIcon = document.getElementById("mobileDarkIcon");


function updateThemeIcons(isDark) {

  // Desktop Icon
  if (darkIcon) {
    darkIcon.className = isDark
      ? "fas fa-sun text-lg"
      : "fas fa-moon text-lg";
  }

  // Mobile Icon
  if (mobileDarkIcon) {
    mobileDarkIcon.className = isDark
      ? "fas fa-sun"
      : "fas fa-moon";
  }

  // Mobile Text
  const mobileDarkSpan = mobileDarkToggle?.querySelector(".dark-text");

  if (mobileDarkSpan) {
    mobileDarkSpan.textContent = isDark ? "Light" : "Dark";
  }
}


// Load saved theme
const savedDarkMode = localStorage.getItem("printforge-dark") === "true";

if (savedDarkMode) {
  document.documentElement.classList.add("dark");
  updateThemeIcons(true);
} else {
  document.documentElement.classList.remove("dark");
  updateThemeIcons(false);
}


function toggleTheme() {

  const isDark = document.documentElement.classList.toggle("dark");

  localStorage.setItem("printforge-dark", isDark);

  updateThemeIcons(isDark);
}

darkToggle?.addEventListener("click", toggleTheme);
mobileDarkToggle?.addEventListener("click", toggleTheme);

  /* ===============================
     ADD CUSTOM STYLES
  =============================== */
  const customStyles = document.createElement('style');
  customStyles.textContent = `
    /* Dark Mode Styles */
    .dark {
      background-color: #0a0f1a;
      color: #e2e8f0;
    }
    .dark nav {
      background-color: #0a2342 !important;
      border-bottom-color: #00e5ff !important;
    }
    .dark .text-gray-800, 
    .dark a:not(.text-white):not([style*="background"]):not(.fa-*) {
      color: #e2e8f0 !important;
    }
    .dark .bg-white {
      background-color: #0e1e2f !important;
    }
    .dark .border-gray-200 {
      border-color: #1e2a3a !important;
    }
    .dark [style*="color: #1e293b"] {
      color: #e2e8f0 !important;
    }
    .dark [style*="color: #e2e8f0"] {
      color: #e2e8f0 !important;
    }
    .dark [style*="background: #00e5ff"] {
      background: #00e5ff !important;
      color: #001f3f !important;
    }
    .dark [style*="border-color: #00e5ff"] {
      border-color: #00e5ff !important;
    }
    .dark .hover\\:bg-cyan-light:hover {
      background-color: #00e5ff20 !important;
    }
    
    /* Cyan utilities */
    .text-cyan {
      color: #00e5ff !important;
    }
    .bg-cyan-light {
      background-color: #00e5ff10;
    }
    .hover\\:bg-cyan-light:hover {
      background-color: #00e5ff20;
    }
    .hover\\:text-cyan:hover {
      color: #00e5ff !important;
    }
    .border-cyan {
      border-color: #00e5ff !important;
    }
    
    /* RTL Specific Styles */
    [dir="rtl"] .space-x-1 > :not([hidden]) ~ :not([hidden]) {
      --tw-space-x-reverse: 1;
    }
    [dir="rtl"] .space-x-3 > :not([hidden]) ~ :not([hidden]) {
      --tw-space-x-reverse: 1;
    }
    [dir="rtl"] .ml-8 {
      margin-left: 0;
      margin-right: 2rem;
    }
    [dir="rtl"] .mr-2 {
      margin-right: 0;
      margin-left: 0.5rem;
    }
    [dir="rtl"] .group-hover\\:pl-6:hover {
      padding-left: 1rem;
      padding-right: 1.5rem;
    }
    
    /* Mobile menu - NO SCROLLING */
    #mobileMenu {
      transition: all 0.3s ease-in-out;
      max-height: calc(100vh - 5rem);
      overflow-y: visible;
    }
    #mobileMenu:not(.hidden) {
      animation: slideDown 0.3s ease-out;
    }
    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    /* Smooth transitions */
    #mobileBtn {
      transition: transform 0.2s ease;
    }
    #mobileBtn:hover {
      transform: scale(1.1);
    }
    
    /* Active link styles */
    .active-link {
      color: #00e5ff !important;
      font-weight: 500;
    }
    
    /* Mobile action buttons - compact */
    .grid-cols-2 {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.75rem;
    }
    
    /* Button text consistency */
    #mobileRtlToggle span, 
    #mobileDarkToggle span {
      font-size: 0.875rem;
    }
    
    /* No scrolling needed */
    body {
      overflow-x: hidden;
    }
  `;
  document.head.appendChild(customStyles);
});