document.addEventListener("DOMContentLoaded", () => {
  const footer = document.getElementById("footer");
  if (!footer) return;
    footer.innerHTML = `
<footer class="w-full mt-16 transition-colors duration-300" style="background-color: #001f3f; color: #e2e8f0;">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid gap-8
              grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">

    <!-- Brand Section -->
    <div class="lg:col-span-1">
      <a href="index.html" class="flex items-center space-x-2 rtl:space-x-reverse group mb-4">
        <span class="text-xl font-bold tracking-tight">
          <span class="text-white">Groww</span><span style="color: #00e5ff; font-weight: 700;">Print</span>
        </span>
      </a>
      <p class="mt-4 text-sm text-gray-300 leading-relaxed">
        Precision additive manufacturing for innovators, engineers, and creators. Industrial-grade 3D printing services with rapid turnaround and exceptional quality.
      </p>

      <!-- Social Icons with Cyan Theme -->
      <div class="mt-6 flex gap-3">
        <a href="#" class="w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg" style="background: #00e5ff10; color: #00e5ff;" onmouseover="this.style.background='#00e5ff'; this.style.color='#001f3f'" onmouseout="this.style.background='#00e5ff10'; this.style.color='#00e5ff'">
          <i class="fab fa-linkedin-in"></i>
        </a>
        <a href="#" class="w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg" style="background: #00e5ff10; color: #00e5ff;" onmouseover="this.style.background='#00e5ff'; this.style.color='#001f3f'" onmouseout="this.style.background='#00e5ff10'; this.style.color='#00e5ff'">
          <i class="fab fa-twitter"></i>
        </a>
        <a href="#" class="w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg" style="background: #00e5ff10; color: #00e5ff;" onmouseover="this.style.background='#00e5ff'; this.style.color='#001f3f'" onmouseout="this.style.background='#00e5ff10'; this.style.color='#00e5ff'">
          <i class="fab fa-github"></i>
        </a>
        <a href="#" class="w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg" style="background: #00e5ff10; color: #00e5ff;" onmouseover="this.style.background='#00e5ff'; this.style.color='#001f3f'" onmouseout="this.style.background='#00e5ff10'; this.style.color='#00e5ff'">
          <i class="fab fa-youtube"></i>
        </a>
      </div>
    </div>

    <!-- Quick Links -->
    <div>
      <h3 class="text-lg font-medium mb-6 relative inline-block" style="color: #ffffff; border-bottom: 2px solid #00e5ff; padding-bottom: 8px;">Quick Links</h3>
      <ul class="space-y-3 text-sm mt-2">
        <li>
          <a href="index.html" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            Home
          </a>
        </li>
        <li>
          <a href="about.html" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            About
          </a>
        </li>
        <li>
          <a href="services.html" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            Services
          </a>
        </li>
        <li>
          <a href="gallery.html" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            Pricing
          </a>
        </li>
        <li>
          <a href="contact.html" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            Contact
          </a>
        </li>
      </ul>
    </div>

    <!-- Services -->
    <div>
      <h3 class="text-lg font-medium mb-6 relative inline-block" style="color: #ffffff; border-bottom: 2px solid #00e5ff; padding-bottom: 8px;">Printing Services</h3>
      <ul class="space-y-3 text-sm mt-2">
        <li>
          <a href="#" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            FDM / FFF Printing
          </a>
        </li>
        <li>
          <a href="#" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            SLA / Resin Printing
          </a>
        </li>
        <li>
          <a href="#" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            SLS / Nylon Printing
          </a>
        </li>
        <li>
          <a href="#" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            Metal 3D Printing
          </a>
        </li>
        <li>
          <a href="#" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            Post-Processing
          </a>
        </li>
      </ul>
    </div>

    <!-- Resources -->
    <div>
      <h3 class="text-lg font-medium mb-6 relative inline-block" style="color: #ffffff; border-bottom: 2px solid #00e5ff; padding-bottom: 8px;">Resources</h3>
      <ul class="space-y-3 text-sm mt-2">
        <li>
          <a href="#" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            Material Guide
          </a>
        </li>
        <li>
          <a href="#" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            Design Guidelines
          </a>
        </li>
        <li>
          <a href="#" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            File Preparation
          </a>
        </li>
        <li>
          <a href="#" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            Client Portal
          </a>
        </li>
        <li>
          <a href="#" class="inline-block transition-all duration-300 hover:translate-x-1" style="color: #e2e8f0; hover:color: #00e5ff;">
            <i class="fas fa-angle-right mr-2" style="color: #00e5ff;"></i>
            FAQ
          </a>
        </li>
      </ul>
    </div>

    <!-- Newsletter & Updates -->
    <div>
      <h3 class="text-lg font-medium mb-6 relative inline-block" style="color: #ffffff; border-bottom: 2px solid #00e5ff; padding-bottom: 8px;">Stay Updated</h3>
      <p class="text-sm text-gray-300 mb-4 leading-relaxed">
        Subscribe for new material releases, printing tips, and exclusive industry insights!
      </p>

      <form class="flex flex-col gap-3" id="newsletterForm">
        <div class="flex flex-col gap-2">
          <input type="email"
            placeholder="Your work email"
            class="w-full px-4 py-3 rounded-lg transition-all focus:outline-none focus:ring-2"
            style="background-color: #ffffff10; border: 1px solid #00e5ff30; color: #ffffff; placeholder: #94a3b8; focus:border-color: #00e5ff; focus:ring-color: #00e5ff20;">
          <button type="submit"
            class="w-full px-4 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style="background: #00e5ff; color: #001f3f; font-weight: 600;">
            <i class="fas fa-paper-plane mr-2"></i>
            Subscribe
          </button>
        </div>
      </form>
      
    
    </div>
  </div>

  <!-- Bottom Bar -->
  <div class="border-t mt-8" style="border-color: #00e5ff30;">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row gap-4 
                justify-between items-center text-sm text-gray-300">

      <div class="flex items-center gap-2">
        <div class="w-6 h-6 rounded-full flex items-center justify-center" style="background: #00e5ff;">
          <i class="fas fa-cube text-white text-xs" style="color: #001f3f;"></i>
        </div>
        <p>© 2026 GrowwPrint — Precision Additive Manufacturing</p>
      </div>

      <div class="flex gap-8">
        <a href="#" class="hover:text-cyan transition-all duration-300 hover:scale-105" style="color: #e2e8f0; hover:color: #00e5ff;">
          Privacy Policy
        </a>
        <a href="#" class="hover:text-cyan transition-all duration-300 hover:scale-105" style="color: #e2e8f0; hover:color: #00e5ff;">
          Terms of Service
        </a>
        <a href="#" class="hover:text-cyan transition-all duration-300 hover:scale-105" style="color: #e2e8f0; hover:color: #00e5ff;">
          Print Resources
        </a>
      </div>
    </div>
  </div>
</footer>
`;

  /* ===============================
     FOOTER INTERACTIVITY
  =============================== */
  
  // Newsletter form submission
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput && emailInput.value) {
        // Show success message
        alert('✨ Thanks for subscribing! Check your inbox for your free organizing tips.');
        emailInput.value = '';
      } else {
        alert('Please enter your email address to get organizing tips!');
      }
    });
  }

  /* ===============================
     SYNC WITH NAVBAR THEME
  =============================== */
  
  // Listen for theme changes from navbar
  function updateFooterTheme() {
    const isDark = document.documentElement.classList.contains('dark');
    const footer = document.querySelector('footer');
    
    if (isDark) {
      footer?.classList.add('dark');
      footer?.classList.remove('bg-orange-50');
      footer?.classList.add('bg-[#1a1a1a]');
    } else {
      footer?.classList.remove('dark');
      footer?.classList.remove('bg-[#1a1a1a]');
      footer?.classList.add('bg-orange-50');
    }
  }

  // Watch for dark mode changes
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.attributeName === 'class') {
        updateFooterTheme();
      }
    });
  });

  observer.observe(document.documentElement, { attributes: true });

  // Initial theme sync
  updateFooterTheme();

  // RTL support for footer
  function updateFooterRTL() {
    const isRTL = document.documentElement.dir === 'rtl';
    
    if (isRTL) {
      // Add RTL-specific class to footer
      document.querySelector('footer')?.classList.add('rtl');
      
      // Adjust icon margins for RTL
      document.querySelectorAll('footer i.fas.fa-angle-right').forEach(icon => {
        icon.classList.remove('mr-2');
        icon.classList.add('ml-2');
      });
    } else {
      document.querySelector('footer')?.classList.remove('rtl');
      
      // Reset icon margins
      document.querySelectorAll('footer i.fas.fa-angle-right').forEach(icon => {
        icon.classList.remove('ml-2');
        icon.classList.add('mr-2');
      });
    }
  }

  // Watch for RTL changes
  const rtlObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.attributeName === 'dir') {
        updateFooterRTL();
      }
    });
  });

  rtlObserver.observe(document.documentElement, { attributes: true });

  // Initial RTL sync
  updateFooterRTL();
   /* ===============================
     ADD FOOTER STYLES
  =============================== */
  const footerStyles = document.createElement('style');
  footerStyles.textContent = `
    /* Base footer styles */
    footer ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    
    footer li {
      margin-bottom: 0.75rem;
      line-height: 1.5;
    }
    
    footer li a {
      display: inline-block;
      text-decoration: none;
    }
    
    /* Ensure consistent icon spacing */
    footer i.fa-angle-right {
      width: 16px;
      display: inline-block;
      text-align: center;
    }
    
    /* Hover effect */
    footer li a:hover {
      transform: translateX(4px);
    }
    
    /* Dark mode styles */
    .dark footer {
      background-color: #001f3f !important;
    }
    
    .dark footer .text-gray-600 {
      color: #b0b0b0 !important;
    }
    
    .dark footer input {
      background-color: #001f3f !important;
      color: white !important;
      border-color: #f9731640 !important;
    }
    
    .dark footer input::placeholder {
      color: #888 !important;
    }
    
    .dark footer input:focus {
      border-color: #f97316 !important;
    }
    
    .dark footer [style*="color: #4A4A4A"] {
      color: #e0e0e0 !important;
    }
    
    .dark footer [style*="color: #2D2D2D"] {
      color: #ffffff !important;
    }
    
    /* RTL specific styles */
    footer.rtl li a:hover {
      transform: translateX(-4px);
    }
    
    [dir="rtl"] footer .ml-2 {
      margin-left: 0;
      margin-right: 0.5rem;
    }
    
    [dir="rtl"] footer .mr-2 {
      margin-right: 0;
      margin-left: 0.5rem;
    }
    
    /* Newsletter button hover */
    footer form button:hover {
      transform: translateY(-2px);
    }
    
    /* Responsive adjustments */
    @media (max-width: 1024px) {
      footer .grid {
        gap: 2rem;
      }
    }
    
    @media (max-width: 640px) {
      footer .grid {
        gap: 1.5rem;
      }
      
      footer h3 {
        margin-bottom: 1rem;
      }
    }
  `;
  document.head.appendChild(footerStyles);
});