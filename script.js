/**
 * FOOD BRIDGE - REDISTRIBUTION PLATFORM
 * Core Application Engine & Data Controller
 * Multi-Page Vanilla JavaScript Implementation
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. SEED DATA & LOCALSTORAGE INITIALIZATION
  // =========================================================================

  const INITIAL_FOOD_LISTINGS = [
    {
      id: 'fb-101',
      title: 'Royal Rajasthani Thali & Paneer Combos',
      restaurant: 'The Grand Heritage Thali',
      category: 'Indian Meals',
      quantity: '40 Packed Meals (Serves 40-45)',
      location: 'Vaishali Nagar, Jaipur',
      prepTime: 'Today, 6:00 PM',
      deadline: 'Today by 10:30 PM',
      status: 'Available',
      description: 'Untouched, freshly prepared banquet meals including Paneer Butter Masala, Dal Baati Churma, steamed basmati rice, chapattis, and gulab jamun in sealed food-grade containers.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80',
      tags: ['100% Pure Veg', 'Hot Packed', 'Ready for Pickup'],
      contactPhone: '+91 98290 12345'
    },
    {
      id: 'fb-102',
      title: 'Artisanal Multigrain Sourdough & Croissants',
      restaurant: 'Bakehouse 43 Artisan Bakery',
      category: 'Bakery & Bread',
      quantity: '22 Loaves & 35 Fresh Pastries',
      location: 'C-Scheme, Jaipur',
      prepTime: 'Today, 3:30 PM',
      deadline: 'Today by 9:30 PM',
      status: 'Available',
      description: 'Day-end surplus from artisanal batch. Fresh whole wheat sourdough loaves, butter croissants, multigrain rolls, and herb focaccia bread safely wrapped in bakery paper bags.',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80',
      tags: ['Fresh Baked', 'Vegetarian', 'Dry Storage'],
      contactPhone: '+91 98290 67890'
    },
    {
      id: 'fb-103',
      title: 'Farm Fresh Organic Vegetable & Fruit Crates',
      restaurant: 'Green Harvest Farmer Market',
      category: 'Fruits & Vegetables',
      quantity: '8 Crates (~55 kg Fresh Produce)',
      location: 'Mansarovar, Jaipur',
      prepTime: 'Harvested Today Morning',
      deadline: 'Today by 8:45 PM',
      status: 'Available',
      description: 'Nutritious surplus produce including crisp spinach, cauliflower, carrots, ripe tomatoes, sweet bananas, and crisp apples. Checked for high freshness.',
      image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=700&q=80',
      tags: ['Organic', 'High Nutrition', 'Immediate Sorting'],
      contactPhone: '+91 98291 22334'
    },
    {
      id: 'fb-104',
      title: 'Dal Makhani, Dum Biryani & Butter Naan Boxes',
      restaurant: 'Saffron Courtyard Restaurant',
      category: 'Indian Meals',
      quantity: '35 Full Portions',
      location: 'Malviya Nagar, Jaipur',
      prepTime: 'Today, 7:15 PM',
      deadline: 'Today by 11:00 PM',
      status: 'Available',
      description: 'Slow-cooked Punjabi Dal Makhani paired with Fragrant Vegetable Dum Biryani, fresh tandoori roti and salad boxes prepared for an evening corporate gathering.',
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80',
      tags: ['Pure Veg', 'Sealed Trays', 'Hot & Fresh'],
      contactPhone: '+91 98292 44556'
    },
    {
      id: 'fb-105',
      title: 'Pasteurised Milk & Unopened Juice Cartons',
      restaurant: 'Metro Mart Regional Depot',
      category: 'Packaged Food',
      quantity: '60 Tetra Paks (1L each)',
      location: 'Jagatpura, Jaipur',
      prepTime: 'Chilled Storage Stock',
      deadline: 'Tomorrow by 12:00 PM',
      status: 'Available',
      description: 'Surplus unopened 1L whole milk and mixed fruit juice tetra paks with minimum 15 days shelf life before expiration. Stored in climate-controlled coolers.',
      image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=700&q=80',
      tags: ['Tetra Pak', 'Sealed', 'Refrigerated'],
      contactPhone: '+91 98293 88990'
    },
    {
      id: 'fb-106',
      title: 'Crisp Assorted Evening Samosas & Kachoris',
      restaurant: 'Jaipur Sweet Delights & Snacks',
      category: 'Snacks & Beverages',
      quantity: '85 Pieces with Sweet & Mint Chutneys',
      location: 'Tonk Road, Jaipur',
      prepTime: 'Today, 5:45 PM',
      deadline: 'Today by 9:00 PM',
      status: 'Available',
      description: 'Freshly fried hot potato samosas and onion pyaaz kachoris with sealed mint chutney and date-tamarind dip tubs. Ideal for community evening meal distribution.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80',
      tags: ['Snack Feast', 'Veg', 'Ready to Eat'],
      contactPhone: '+91 98294 11223'
    }
  ];

  const INITIAL_NGOS = [
    {
      id: 'ngo-01',
      name: 'Asha Hunger Relief Foundation',
      regNo: 'RJ/2019/008431',
      person: 'Dr. Ramesh Sharma',
      email: 'contact@asharelief.org',
      phone: '+91 98290 11223',
      city: 'Jaipur',
      address: 'Plot 45, Sector 7, Malviya Nagar, Jaipur',
      desc: 'Dedicated to serving slum clusters and orphanages across Jaipur with warm, nutritious meals.',
      registeredAt: '2024-01-15'
    },
    {
      id: 'ngo-02',
      name: 'Jaipur City Food Bank',
      regNo: 'RJ/2021/014529',
      person: 'Sunita Meena',
      email: 'jaipurfoodbank@gmail.com',
      phone: '+91 98295 99887',
      city: 'Jaipur',
      address: '22 Godam Industrial Area, Jaipur',
      desc: 'Mobile food rescue units equipped with temperature-controlled insulated carriers.',
      registeredAt: '2024-03-20'
    }
  ];

  // Helper to get listings
  function getListings() {
    try {
      const stored = localStorage.getItem('foodbridge_listings');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error reading foodbridge_listings from localStorage', e);
    }
    localStorage.setItem('foodbridge_listings', JSON.stringify(INITIAL_FOOD_LISTINGS));
    return INITIAL_FOOD_LISTINGS;
  }

  // Helper to save listings
  function saveListings(listings) {
    try {
      localStorage.setItem('foodbridge_listings', JSON.stringify(listings));
    } catch (e) {
      console.error('Error saving listings to localStorage', e);
    }
  }

  // Helper to get NGOs
  function getNGOs() {
    try {
      const stored = localStorage.getItem('foodbridge_ngos');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error reading foodbridge_ngos', e);
    }
    localStorage.setItem('foodbridge_ngos', JSON.stringify(INITIAL_NGOS));
    return INITIAL_NGOS;
  }

  // Helper to save NGOs
  function saveNGOs(ngos) {
    try {
      localStorage.setItem('foodbridge_ngos', JSON.stringify(ngos));
    } catch (e) {
      console.error('Error saving NGOs', e);
    }
  }

  // =========================================================================
  // 2. TOAST NOTIFICATION UTILITY
  // =========================================================================
  function showToast(message, type = 'info', duration = 4000) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconClass = 'fa-circle-info';
    if (type === 'success') iconClass = 'fa-circle-check';
    if (type === 'error') iconClass = 'fa-triangle-exclamation';

    toast.innerHTML = `
      <i class="fa-solid ${iconClass}"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    // Trigger enter animation
    setTimeout(() => {
      toast.classList.add('show');
    }, 50);

    // Removal
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, duration);
  }

  // =========================================================================
  // 3. COMMON NAVIGATION & GLOBAL UI SETUP
  // =========================================================================
  function initGlobalNav() {
    // Mobile Drawer Toggle
    const toggleBtn = document.getElementById('mobile-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('mobile-drawer-overlay');
    const closeBtn = document.getElementById('mobile-drawer-close');

    if (toggleBtn && drawer && overlay) {
      toggleBtn.addEventListener('click', function () {
        drawer.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      });

      const closeDrawer = function () {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      };

      if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
      overlay.addEventListener('click', closeDrawer);
    }

    // Sticky Navbar Scroll Elevation
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 20) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      });
    }

    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 400) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      });

      backToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Highlight Active Link based on pathname
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && (href === currentPath || (currentPath === '' && href === 'index.html'))) {
        link.classList.add('active');
      }
    });

    // Newsletter subscription form in footer
    const newsletterForm = document.getElementById('footer-newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const emailInput = document.getElementById('newsletter-email');
        if (emailInput && emailInput.value.trim()) {
          showToast(`Thank you! ${emailInput.value.trim()} is now subscribed to Food Bridge alerts.`, 'success');
          emailInput.value = '';
        }
      });
    }
  }

  // =========================================================================
  // 4. MODALS (DETAILS & REQUEST FOOD)
  // =========================================================================
  let currentActiveListing = null;

  function openFoodDetailsModal(listingId) {
    const listings = getListings();
    const item = listings.find(l => l.id === listingId);
    if (!item) return;

    currentActiveListing = item;
    const modal = document.getElementById('food-details-modal');
    if (!modal) return;

    document.getElementById('modal-food-img').src = item.image;
    document.getElementById('modal-food-title').textContent = item.title;
    document.getElementById('modal-food-category').textContent = item.category;
    document.getElementById('modal-food-restaurant').textContent = item.restaurant;
    document.getElementById('modal-food-quantity').textContent = item.quantity;
    document.getElementById('modal-food-location').textContent = item.location;
    document.getElementById('modal-food-preptime').textContent = item.prepTime;
    document.getElementById('modal-food-deadline').textContent = item.deadline;
    document.getElementById('modal-food-desc').textContent = item.description;

    const statusBadge = document.getElementById('modal-food-status');
    statusBadge.textContent = item.status;
    statusBadge.className = `badge ${item.status === 'Available' ? 'badge-available' : 'badge-requested'}`;

    const tagsContainer = document.getElementById('modal-food-tags');
    if (tagsContainer && item.tags) {
      tagsContainer.innerHTML = item.tags.map(t => `<span class="badge badge-green">${t}</span>`).join(' ');
    }

    const requestBtn = document.getElementById('modal-request-cta');
    if (requestBtn) {
      if (item.status === 'Requested') {
        requestBtn.disabled = true;
        requestBtn.textContent = 'Already Requested by NGO';
        requestBtn.className = 'btn btn-outline';
      } else {
        requestBtn.disabled = false;
        requestBtn.textContent = 'Request This Food Donation';
        requestBtn.className = 'btn btn-primary';
        requestBtn.onclick = function () {
          closeModal('food-details-modal');
          openFoodRequestModal(item.id);
        };
      }
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function openFoodRequestModal(listingId) {
    const listings = getListings();
    const item = listings.find(l => l.id === listingId);
    if (!item) return;

    currentActiveListing = item;
    const modal = document.getElementById('food-request-modal');
    if (!modal) return;

    document.getElementById('req-modal-food-name').textContent = item.title;
    document.getElementById('req-modal-restaurant').textContent = item.restaurant;
    document.getElementById('req-modal-qty').textContent = item.quantity;
    document.getElementById('req-modal-deadline').textContent = item.deadline;
    document.getElementById('req-modal-location').textContent = item.location;

    // Reset form inputs
    const form = document.getElementById('ngo-request-form');
    if (form) form.reset();

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  function setupModalListeners() {
    // Close on click of close buttons
    document.querySelectorAll('.modal-close-btn, .modal-cancel-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const modal = this.closest('.modal-overlay');
        if (modal) {
          modal.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });

    // Close on click outside modal content
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.addEventListener('click', function (e) {
        if (e.target === this) {
          this.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });

    // Close on escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => {
          m.classList.remove('active');
        });
        document.body.style.overflow = '';
      }
    });

    // Handle Request Food Submission
    const reqForm = document.getElementById('ngo-request-form');
    if (reqForm) {
      reqForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!currentActiveListing) return;

        const ngoName = document.getElementById('req-ngo-name').value.trim();
        const contactPerson = document.getElementById('req-contact-person').value.trim();
        const phone = document.getElementById('req-phone').value.trim();
        const pickupEta = document.getElementById('req-eta').value.trim();
        const notes = document.getElementById('req-notes') ? document.getElementById('req-notes').value.trim() : '';

        if (!ngoName || !contactPerson || !phone || !pickupEta) {
          showToast('Please fill out all required fields to submit your request.', 'error');
          return;
        }

        // Update listing status
        const listings = getListings();
        const itemIdx = listings.findIndex(l => l.id === currentActiveListing.id);
        if (itemIdx > -1) {
          listings[itemIdx].status = 'Requested';
          listings[itemIdx].requestedBy = {
            ngoName,
            contactPerson,
            phone,
            pickupEta,
            notes,
            requestedAt: new Date().toISOString()
          };
          saveListings(listings);
        }

        // Store request log in localStorage
        try {
          const reqLogs = JSON.parse(localStorage.getItem('foodbridge_requests') || '[]');
          reqLogs.push({
            listingId: currentActiveListing.id,
            foodTitle: currentActiveListing.title,
            restaurant: currentActiveListing.restaurant,
            ngoName,
            contactPerson,
            phone,
            pickupEta,
            timestamp: new Date().toLocaleString()
          });
          localStorage.setItem('foodbridge_requests', JSON.stringify(reqLogs));
        } catch (err) {
          console.error(err);
        }

        closeModal('food-request-modal');
        showToast(`Success! Food request submitted for ${currentActiveListing.title}. Coordinating with ${currentActiveListing.restaurant}.`, 'success', 5000);

        // Refresh views if present
        if (typeof renderMarketplace === 'function') {
          renderMarketplace();
        }
        if (typeof renderFeaturedListings === 'function') {
          renderFeaturedListings();
        }
      });
    }
  }

  // =========================================================================
  // 5. FOOD CARD GENERATION UTILITY
  // =========================================================================
  function createFoodCardHTML(item) {
    const isAvailable = item.status === 'Available';
    const statusClass = isAvailable ? 'badge-available' : 'badge-requested';

    return `
      <div class="food-card" data-id="${item.id}" data-category="${item.category}" data-location="${item.location}">
        <div class="food-img-container">
          <img src="${item.image}" alt="${item.title}" class="food-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80'">
          <div class="food-badge-overlay">
            <span class="badge badge-orange">${item.category}</span>
          </div>
          <div class="food-status-tag">
            <span class="badge ${statusClass}">
              <i class="fa-solid ${isAvailable ? 'fa-circle-check' : 'fa-clock'}"></i> ${item.status}
            </span>
          </div>
        </div>
        <div class="food-card-body">
          <div class="food-restaurant-meta">
            <span class="restaurant-name"><i class="fa-solid fa-store"></i> ${item.restaurant}</span>
            <span class="demo-pill">DEMO DATA</span>
          </div>
          <h3 class="food-card-title">${item.title}</h3>
          <p class="food-description-snippet">${item.description}</p>
          <div class="food-details-list">
            <div class="detail-row">
              <span><i class="fa-solid fa-box-archive"></i> Quantity</span>
              <span>${item.quantity}</span>
            </div>
            <div class="detail-row">
              <span><i class="fa-solid fa-location-dot"></i> Location</span>
              <span>${item.location}</span>
            </div>
            <div class="detail-row">
              <span><i class="fa-regular fa-clock"></i> Pickup By</span>
              <span class="text-orange">${item.deadline}</span>
            </div>
          </div>
          <div class="food-card-actions">
            <button type="button" class="btn btn-outline btn-sm btn-view-details" onclick="window.FoodBridge.openDetails('${item.id}')">
              <i class="fa-regular fa-eye"></i> Details
            </button>
            ${isAvailable ? `
              <button type="button" class="btn btn-primary btn-sm btn-request-food" onclick="window.FoodBridge.openRequest('${item.id}')">
                <i class="fa-solid fa-hand-holding-heart"></i> Request Food
              </button>
            ` : `
              <button type="button" class="btn btn-outline btn-sm" disabled style="opacity:0.6; cursor:not-allowed;">
                <i class="fa-solid fa-check-double"></i> Reserved
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 6. HOMEPAGE SPECIFICS (INDEX.HTML)
  // =========================================================================
  function initHomePage() {
    renderFeaturedListings();
    initFAQ();
    initAnimatedCounters();
  }

  function renderFeaturedListings() {
    const container = document.getElementById('featured-food-grid');
    if (!container) return;

    const listings = getListings();
    // Grab top 3 available items
    const featured = listings.slice(0, 3);

    if (featured.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-bowl-food empty-state-icon"></i>
          <h3>No Listings Currently Available</h3>
          <p>Check back shortly or register surplus food from your kitchen.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = featured.map(createFoodCardHTML).join('');
  }

  // =========================================================================
  // 7. EXPLORE FOOD MARKETPLACE (EXPLORE-FOOD.HTML)
  // =========================================================================
  let currentCategoryFilter = 'all';
  let currentLocationFilter = 'all';
  let currentStatusFilter = 'all';
  let currentSearchQuery = '';
  let currentSortBy = 'deadline';

  function initExploreFoodPage() {
    setupFilterListeners();
    renderMarketplace();
  }

  function setupFilterListeners() {
    // Search input
    const searchInput = document.getElementById('food-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        currentSearchQuery = e.target.value.toLowerCase().trim();
        renderMarketplace();
      });
    }

    // Category pills
    const pills = document.querySelectorAll('.cat-pill');
    pills.forEach(pill => {
      pill.addEventListener('click', function () {
        pills.forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        currentCategoryFilter = this.getAttribute('data-category') || 'all';
        renderMarketplace();
      });
    });

    // Location dropdown
    const locationSelect = document.getElementById('filter-location');
    if (locationSelect) {
      locationSelect.addEventListener('change', function (e) {
        currentLocationFilter = e.target.value;
        renderMarketplace();
      });
    }

    // Status dropdown
    const statusSelect = document.getElementById('filter-status');
    if (statusSelect) {
      statusSelect.addEventListener('change', function (e) {
        currentStatusFilter = e.target.value;
        renderMarketplace();
      });
    }

    // Sort dropdown
    const sortSelect = document.getElementById('sort-by');
    if (sortSelect) {
      sortSelect.addEventListener('change', function (e) {
        currentSortBy = e.target.value;
        renderMarketplace();
      });
    }

    // Reset filters button in empty state
    document.addEventListener('click', function (e) {
      if (e.target && e.target.id === 'btn-reset-filters') {
        currentCategoryFilter = 'all';
        currentLocationFilter = 'all';
        currentStatusFilter = 'all';
        currentSearchQuery = '';

        if (searchInput) searchInput.value = '';
        if (locationSelect) locationSelect.value = 'all';
        if (statusSelect) statusSelect.value = 'all';
        pills.forEach(p => {
          if (p.getAttribute('data-category') === 'all') p.classList.add('active');
          else p.classList.remove('active');
        });

        renderMarketplace();
      }
    });
  }

  function renderMarketplace() {
    const grid = document.getElementById('marketplace-food-grid');
    const countDisplay = document.getElementById('marketplace-count');
    if (!grid) return;

    let listings = getListings();

    // 1. Search filter
    if (currentSearchQuery) {
      listings = listings.filter(item => {
        return (
          item.title.toLowerCase().includes(currentSearchQuery) ||
          item.restaurant.toLowerCase().includes(currentSearchQuery) ||
          item.location.toLowerCase().includes(currentSearchQuery) ||
          item.category.toLowerCase().includes(currentSearchQuery) ||
          item.description.toLowerCase().includes(currentSearchQuery)
        );
      });
    }

    // 2. Category filter
    if (currentCategoryFilter !== 'all') {
      listings = listings.filter(item => item.category === currentCategoryFilter);
    }

    // 3. Location filter
    if (currentLocationFilter !== 'all') {
      listings = listings.filter(item => item.location.includes(currentLocationFilter));
    }

    // 4. Status filter
    if (currentStatusFilter !== 'all') {
      listings = listings.filter(item => item.status === currentStatusFilter);
    }

    // 5. Sorting
    if (currentSortBy === 'newest') {
      listings.reverse();
    } else if (currentSortBy === 'status') {
      listings.sort((a, b) => a.status.localeCompare(b.status));
    }

    // Update count badge
    if (countDisplay) {
      countDisplay.innerHTML = `Showing <strong>${listings.length}</strong> available listings`;
    }

    // Render results
    if (listings.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-magnifying-glass empty-state-icon"></i>
          <h3>No Matching Food Listings Found</h3>
          <p>Try adjusting your search keywords, category filters, or selected Jaipur locality.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-reset-filters">
            <i class="fa-solid fa-rotate-left"></i> Reset All Filters
          </button>
        </div>
      `;
      return;
    }

    grid.innerHTML = listings.map(createFoodCardHTML).join('');
  }

  // =========================================================================
  // 8. RESTAURANT DONATION FORM (DONATE-FOOD.HTML)
  // =========================================================================
  function initDonatePage() {
    const form = document.getElementById('restaurant-donation-form');
    if (!form) return;

    // Preset Image Picker
    let selectedImageUrl = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80';
    const presetOptions = document.querySelectorAll('.preset-img-option');
    const customImgInput = document.getElementById('donate-custom-img');

    presetOptions.forEach(opt => {
      opt.addEventListener('click', function () {
        presetOptions.forEach(o => o.classList.remove('selected'));
        this.classList.add('selected');
        selectedImageUrl = this.getAttribute('data-url');
        if (customImgInput) customImgInput.value = '';
      });
    });

    if (customImgInput) {
      customImgInput.addEventListener('input', function () {
        if (this.value.trim()) {
          presetOptions.forEach(o => o.classList.remove('selected'));
          selectedImageUrl = this.value.trim();
        }
      });
    }

    // Form Submission
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const restaurantName = document.getElementById('donate-restaurant-name').value.trim();
      const contactPerson = document.getElementById('donate-contact-person').value.trim();
      const phone = document.getElementById('donate-phone').value.trim();
      const foodName = document.getElementById('donate-food-name').value.trim();
      const category = document.getElementById('donate-category').value;
      const quantity = document.getElementById('donate-quantity').value.trim();
      const address = document.getElementById('donate-address').value.trim();
      const prepTime = document.getElementById('donate-preptime').value.trim();
      const deadline = document.getElementById('donate-deadline').value.trim();
      const description = document.getElementById('donate-desc').value.trim();
      const vegType = document.getElementById('donate-veg-type') ? document.getElementById('donate-veg-type').value : 'Pure Veg';

      // Validation
      if (!restaurantName || !contactPerson || !phone || !foodName || !category || !quantity || !address || !deadline) {
        showToast('Please complete all required fields indicated with an asterisk (*).', 'error');
        return;
      }

      const newListing = {
        id: 'fb-' + Date.now().toString().slice(-4),
        title: foodName,
        restaurant: restaurantName,
        category: category,
        quantity: quantity,
        location: address,
        prepTime: prepTime || 'Today, Fresh',
        deadline: deadline,
        status: 'Available',
        description: description || 'Freshly prepared surplus donation in safe containers.',
        image: selectedImageUrl,
        tags: [vegType, 'Verified Kitchen', 'Fresh Surplus'],
        contactPhone: phone,
        listedAt: new Date().toISOString()
      };

      const listings = getListings();
      listings.unshift(newListing);
      saveListings(listings);

      // Open Success Modal
      const successModal = document.getElementById('donation-success-modal');
      if (successModal) {
        document.getElementById('success-listing-name').textContent = newListing.title;
        document.getElementById('success-listing-qty').textContent = newListing.quantity;
        document.getElementById('success-listing-deadline').textContent = newListing.deadline;
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      } else {
        showToast(`Congratulations! "${newListing.title}" is now published on the Food Marketplace!`, 'success', 5000);
      }

      form.reset();
    });

    // Reset button handler
    const resetBtn = document.getElementById('btn-reset-donation');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        presetOptions.forEach((o, i) => {
          if (i === 0) o.classList.add('selected');
          else o.classList.remove('selected');
        });
        showToast('Donation form reset.', 'info');
      });
    }
  }

  // =========================================================================
  // 9. NGO REGISTRATION (NGO-REGISTER.HTML)
  // =========================================================================
  function initNgoRegisterPage() {
    const form = document.getElementById('ngo-registration-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const ngoName = document.getElementById('ngo-name').value.trim();
      const regNo = document.getElementById('ngo-reg-no').value.trim();
      const person = document.getElementById('ngo-contact-person').value.trim();
      const email = document.getElementById('ngo-email').value.trim();
      const phone = document.getElementById('ngo-phone').value.trim();
      const city = document.getElementById('ngo-city').value.trim();
      const address = document.getElementById('ngo-address').value.trim();
      const desc = document.getElementById('ngo-desc').value.trim();
      const cause = document.getElementById('ngo-cause') ? document.getElementById('ngo-cause').value : 'Hunger Relief';

      if (!ngoName || !regNo || !person || !email || !phone || !address) {
        showToast('Please fill out all mandatory NGO verification details.', 'error');
        return;
      }

      const newNGO = {
        id: 'ngo-' + Date.now().toString().slice(-4),
        name: ngoName,
        regNo: regNo,
        person: person,
        email: email,
        phone: phone,
        city: city || 'Jaipur',
        address: address,
        desc: desc,
        cause: cause,
        registeredAt: new Date().toISOString()
      };

      const ngos = getNGOs();
      ngos.push(newNGO);
      saveNGOs(ngos);

      const successModal = document.getElementById('ngo-success-modal');
      if (successModal) {
        document.getElementById('success-ngo-name').textContent = newNGO.name;
        document.getElementById('success-ngo-reg').textContent = newNGO.regNo;
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      } else {
        showToast(`Welcome! ${newNGO.name} has been successfully registered on Food Bridge.`, 'success', 5000);
      }

      form.reset();
    });
  }

  // =========================================================================
  // 10. IMPACT DASHBOARD & CALCULATOR (IMPACT.HTML)
  // =========================================================================
  function initImpactPage() {
    initAnimatedCounters();
    initImpactCalculator();
  }

  function initAnimatedCounters() {
    const statElements = document.querySelectorAll('.counter-val');
    if (statElements.length === 0) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1800; // ms
          const stepTime = 25;
          const steps = duration / stepTime;
          const increment = target / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              el.textContent = target.toLocaleString('en-IN') + suffix;
              clearInterval(timer);
            } else {
              el.textContent = Math.floor(current).toLocaleString('en-IN') + suffix;
            }
          }, stepTime);

          obs.unobserve(el);
        }
      });
    }, { threshold: 0.2 });

    statElements.forEach(el => observer.observe(el));
  }

  function initImpactCalculator() {
    const slider = document.getElementById('impact-slider');
    const input = document.getElementById('impact-input');
    const resMeals = document.getElementById('calc-res-meals');
    const resKg = document.getElementById('calc-res-kg');
    const resCo2 = document.getElementById('calc-res-co2');
    const resWater = document.getElementById('calc-res-water');

    if (!slider || !input) return;

    function updateCalculations(meals) {
      meals = parseInt(meals, 10) || 0;
      if (meals < 1) meals = 1;
      if (meals > 5000) meals = 5000;

      slider.value = meals;
      input.value = meals;

      // Factors:
      // ~0.42 kg food per standard meal
      // ~2.5 kg CO2e saved per kg of food waste avoided
      // ~150 Liters of water saved per meal saved
      const kgSaved = Math.round(meals * 0.42);
      const co2Saved = Math.round(kgSaved * 2.5);
      const waterSaved = Math.round(meals * 150);

      if (resMeals) resMeals.textContent = meals.toLocaleString('en-IN');
      if (resKg) resKg.textContent = kgSaved.toLocaleString('en-IN') + ' kg';
      if (resCo2) resCo2.textContent = co2Saved.toLocaleString('en-IN') + ' kg';
      if (resWater) resWater.textContent = waterSaved.toLocaleString('en-IN') + ' L';
    }

    slider.addEventListener('input', function (e) {
      updateCalculations(e.target.value);
    });

    input.addEventListener('change', function (e) {
      updateCalculations(e.target.value);
    });

    // Run initial calc
    updateCalculations(slider.value || 250);
  }

  // =========================================================================
  // 11. CONTACT PAGE (CONTACT.HTML)
  // =========================================================================
  function initContactPage() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const phone = document.getElementById('contact-phone').value.trim();
      const org = document.getElementById('contact-org').value.trim();
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out your Name, Email, and Message.', 'error');
        return;
      }

      try {
        const msgs = JSON.parse(localStorage.getItem('foodbridge_contacts') || '[]');
        msgs.push({
          name,
          email,
          phone,
          org,
          subject,
          message,
          timestamp: new Date().toLocaleString()
        });
        localStorage.setItem('foodbridge_contacts', JSON.stringify(msgs));
      } catch (err) {
        console.error(err);
      }

      showToast(`Thank you, ${name}! Your inquiry has been sent to our Jaipur team.`, 'success', 5000);
      form.reset();
    });

    initFAQ();
  }

  // =========================================================================
  // 12. FAQ ACCORDION ENGINE
  // =========================================================================
  function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(btn => {
      btn.addEventListener('click', function () {
        const item = this.parentElement;
        const isActive = item.classList.contains('active');

        // Close others in same accordion
        const siblingItems = item.parentElement.querySelectorAll('.faq-item');
        siblingItems.forEach(sib => sib.classList.remove('active'));

        if (!isActive) {
          item.classList.add('active');
        }
      });
    });
  }

  // =========================================================================
  // 13. MASTER PAGE ROUTER & DOM READY
  // =========================================================================
  document.addEventListener('DOMContentLoaded', function () {
    // Shared Across All Pages
    initGlobalNav();
    setupModalListeners();

    // Check Current Page
    const pageId = document.body.getAttribute('data-page');

    if (pageId === 'home') {
      initHomePage();
    } else if (pageId === 'explore') {
      initExploreFoodPage();
    } else if (pageId === 'donate') {
      initDonatePage();
    } else if (pageId === 'ngo') {
      initNgoRegisterPage();
    } else if (pageId === 'impact') {
      initImpactPage();
    } else if (pageId === 'contact') {
      initContactPage();
    }
  });

  // Expose global controller for inline onclick helpers
  window.FoodBridge = {
    openDetails: openFoodDetailsModal,
    openRequest: openFoodRequestModal,
    closeModal: closeModal,
    showToast: showToast,
    resetToDemoData: function () {
      localStorage.setItem('foodbridge_listings', JSON.stringify(INITIAL_FOOD_LISTINGS));
      localStorage.setItem('foodbridge_ngos', JSON.stringify(INITIAL_NGOS));
      showToast('Food Bridge demonstration dataset reset successfully.', 'info');
      setTimeout(() => window.location.reload(), 1000);
    }
  };

})();
