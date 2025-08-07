// Global Variables
let currentLanguage = "ar"
let filteredProducts = []
let currentPage = 1
const productsPerPage = 12
let isLoading = false
let heroSlideIndex = 0
let testimonialIndex = 0
let heroSlideInterval
let testimonialInterval

// Products Data (embedded to avoid fetch issues)
const PRODUCTS_DATA = [
  {
    id: "1",
    title: "غرفة نوم كلاسيكية فاخرة",
    titleEn: "Classic Luxury Bedroom",
    img: "./image/download.jfif",
    material: "wood",
    category: "bedroom",
  },
  {
    id: "2",
    title: "غرفة نوم عصرية مودرن",
    titleEn: "Modern Contemporary Bedroom",
    img: "./image/Delicate-bedroom-01.webp",
    material: "wood",
    category: "bedroom",
  },
  {
    id: "3",
    title: "مطبخ خشبي أمريكي",
    titleEn: "American Wooden Kitchen",
    img: "./image/se3.jpg",
    material: "wood",
    category: "kitchen",
  },
  {
    id: "4",
    title: "مطبخ كلاسيكي فاخر",
    titleEn: "Classic Luxury Kitchen",
    img: "./image/IMG-20240725-WA0020.jpg",
    material: "wood",
    category: "kitchen",
  },
  {
    id: "5",
    title: "باب خشبي منحوت",
    titleEn: "Carved Wooden Door",
    img: "./image/",
    material: "wood",
    category: "doors",
  },
  {
    id: "6",
    title: "أبواب داخلية أنيقة",
    titleEn: "Elegant Interior Doors",
    img: "/placeholder.svg?height=300&width=400&text=أبواب+داخلية",
    material: "wood",
    category: "doors",
  },
  {
    id: "7",
    title: "طاولة طعام دائرية",
    titleEn: "Round Dining Table",
    img: "/placeholder.svg?height=300&width=400&text=طاولة+طعام+دائرية",
    material: "wood",
    category: "tables",
  },
  {
    id: "8",
    title: "طاولة قهوة عصرية",
    titleEn: "Modern Coffee Table",
    img: "/placeholder.svg?height=300&width=400&text=طاولة+قهوة",
    material: "wood",
    category: "tables",
  },
  {
    id: "9",
    title: "ديكور جداري خشبي",
    titleEn: "Wooden Wall Decoration",
    img: "/placeholder.svg?height=300&width=400&text=ديكور+جداري",
    material: "wood",
    category: "decorations",
  },
  {
    id: "10",
    title: "تكسية جدران فاخرة",
    titleEn: "Luxury Wall Cladding",
    img: "/placeholder.svg?height=300&width=400&text=تكسية+جدران",
    material: "wood",
    category: "decorations",
  },
  {
    id: "11",
    title: "مكتبة خشبية مدمجة",
    titleEn: "Built-in Wooden Library",
    img: "/placeholder.svg?height=300&width=400&text=مكتبة+خشبية",
    material: "wood",
    category: "decorations",
  },
  {
    id: "12",
    title: "خزانة ملابس واسعة",
    titleEn: "Spacious Wardrobe",
    img: "./image/IMG-20230504-WA0074.jpg",
    material: "wood",
    category: "bedroom",
  },
  {
    id: "13",
    title: "باب ألومنيوم حديث",
    titleEn: "Modern Aluminum Door",
    img: "/placeholder.svg?height=300&width=400&text=باب+ألوميتال",
    material: "aluminum",
    category: "doors",
  },
  {
    id: "14",
    title: "نوافذ ألومنيوم عازلة",
    titleEn: "Insulated Aluminum Windows",
    img: "/placeholder.svg?height=300&width=400&text=نوافذ+ألوميتال",
    material: "aluminum",
    category: "doors",
  },
  {
    id: "15",
    title: "مطبخ ألومنيوم عصري",
    titleEn: "Modern Aluminum Kitchen",
    img: "/placeholder.svg?height=300&width=400&text=مطبخ+ألوميتال",
    material: "aluminum",
    category: "kitchen",
  },
  {
    id: "16",
    title: "خزائن ألومنيوم للمطبخ",
    titleEn: "Aluminum Kitchen Cabinets",
    img: "/placeholder.svg?height=300&width=400&text=خزائن+ألوميتال",
    material: "aluminum",
    category: "kitchen",
  },
  {
    id: "17",
    title: "مرايا بإطار ألومنيوم",
    titleEn: "Aluminum Frame Mirrors",
    img: "/placeholder.svg?height=300&width=400&text=مرايا+ألوميتال",
    material: "aluminum",
    category: "decorations",
  },
  {
    id: "18",
    title: "أبواب شرفات ألومنيوم",
    titleEn: "Aluminum Balcony Doors",
    img: "/placeholder.svg?height=300&width=400&text=أبواب+شرفات",
    material: "aluminum",
    category: "doors",
  },
  {
    id: "19",
    title: "واجهات ألومنيوم مودرن",
    titleEn: "Modern Aluminum Facades",
    img: "/placeholder.svg?height=300&width=400&text=واجهات+ألوميتال",
    material: "aluminum",
    category: "decorations",
  },
  {
    id: "20",
    title: "طاولة اجتماعات خشبية",
    titleEn: "Wooden Conference Table",
    img: "/placeholder.svg?height=300&width=400&text=طاولة+اجتماعات",
    material: "wood",
    category: "tables",
  },
]

// Language translations
const TRANSLATIONS = {
  ar: {
    // Categories
    bedroom: "غرف نوم",
    kitchen: "مطابخ",
    doors: "أبواب",
    tables: "طاولات",
    decorations: "ديكورات",
    // Materials
    wood: "خشب",
    aluminum: "ألوميتال",
    // Actions
    viewDetails: "عرض التفاصيل",
    inquiry: "استفسار",
    loadMore: "تحميل المزيد",
    // Messages
    noProducts: "لا توجد منتجات مطابقة للفلاتر المحددة",
    tryOtherFilters: "يرجى تجربة فلاتر أخرى للعثور على المنتجات المناسبة",
    loading: "جاري التحميل...",
    error: "حدث خطأ في تحميل المنتجات",
    retry: "إعادة المحاولة",
    messageSent: "تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.",
    sending: "جاري الإرسال...",
    // WhatsApp message
    whatsappInquiry: "أريد الاستفسار عن: ",
  },
  en: {
    // Categories
    bedroom: "Bedrooms",
    kitchen: "Kitchens",
    doors: "Doors",
    tables: "Tables",
    decorations: "Decorations",
    // Materials
    wood: "Wood",
    aluminum: "Aluminum",
    // Actions
    viewDetails: "View Details",
    inquiry: "Inquiry",
    loadMore: "Load More",
    // Messages
    noProducts: "No products match the selected filters",
    tryOtherFilters: "Please try other filters to find suitable products",
    loading: "Loading...",
    error: "Error loading products",
    retry: "Retry",
    messageSent: "Your message has been sent successfully! We will contact you soon.",
    sending: "Sending...",
    // WhatsApp message
    whatsappInquiry: "I want to inquire about: ",
  },
}

// DOM Elements
const loadingScreen = document.getElementById("loading-screen")
const productsContainer = document.getElementById("products-container")
const loadMoreBtn = document.getElementById("loadMoreBtn")
const topBtn = document.getElementById("topBtn")
const whatsappBtn = document.getElementById("whatsappBtn")
const langToggle = document.getElementById("langToggle")
const totalProductsEl = document.getElementById("totalProducts")

// Bootstrap reference
const bootstrap = window.bootstrap

// Initialize the website
document.addEventListener("DOMContentLoaded", () => {
  initializeWebsite()
})

// Initialize website functionality
function initializeWebsite() {
  // Hide loading screen
  setTimeout(() => {
    if (loadingScreen) {
      loadingScreen.classList.add("hidden")
    }
  }, 2000)

  // Initialize AOS if available
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    })
  }

  // Setup event listeners
  setupEventListeners()

  // Initialize hero slider
  initializeHeroSlider()

  // Initialize testimonials slider
  initializeTestimonialsSlider()

  // Load products data
  loadProducts()

  // Setup scroll effects
  setupScrollEffects()

  // Setup navbar effects
  setupNavbarEffects()

  // Animate stats on scroll
  animateStatsOnScroll()

  // Setup contact form
  setupContactForm()

  // Initialize messages system
  initializeMessagesSystem()
}

// Load products data
function loadProducts() {
  try {
    // Copy products data to global array
    filteredProducts = [...PRODUCTS_DATA]

    // Initial filter
    filterProducts()
  } catch (error) {
    console.error("Error loading products:", error)
    showError(TRANSLATIONS[currentLanguage].error)
  }
}

// Setup event listeners
function setupEventListeners() {
  // Language toggle
  if (langToggle) {
    langToggle.addEventListener("click", toggleLanguage)
  }

  // Filter change events
  document.querySelectorAll('input[name="material"], input[name="category"]').forEach((input) => {
    input.addEventListener("change", filterProducts)
  })

  // Load more button
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", loadMoreProducts)
  }

  // Scroll to top button
  if (topBtn) {
    topBtn.addEventListener("click", scrollToTop)
  }

  // WhatsApp button
  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", openWhatsApp)
  }

  // Window scroll event
  window.addEventListener("scroll", handleScroll)

  // Window resize event
  window.addEventListener("resize", handleResize)

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        const offsetTop = target.offsetTop - 100
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        })
      }
    })
  })
}

// Language toggle functionality
function toggleLanguage() {
  currentLanguage = currentLanguage === "ar" ? "en" : "ar"

  // Update HTML attributes
  document.documentElement.lang = currentLanguage
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr"

  // Update language button
  if (langToggle) {
    const langText = langToggle.querySelector(".lang-text")
    if (langText) {
      langText.textContent = currentLanguage === "ar" ? "EN" : "AR"
    }
  }

  // Update all translatable elements
  updateTranslations()

  // Re-filter products to update display
  filterProducts()

  // Show notification
  showNotification(currentLanguage === "ar" ? "تم التبديل إلى العربية" : "Switched to English")
}

// Update translations for all elements
function updateTranslations() {
  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    const text = currentLanguage === "ar" ? element.getAttribute("data-ar") : element.getAttribute("data-en")
    if (text) {
      element.textContent = text
    }
  })

  // Update placeholders
  document.querySelectorAll("[data-placeholder-ar][data-placeholder-en]").forEach((element) => {
    const placeholder =
      currentLanguage === "ar"
        ? element.getAttribute("data-placeholder-ar")
        : element.getAttribute("data-placeholder-en")
    if (placeholder) {
      element.placeholder = placeholder
    }
  })

  // Update select options
  document.querySelectorAll("option[data-ar][data-en]").forEach((option) => {
    const text = currentLanguage === "ar" ? option.getAttribute("data-ar") : option.getAttribute("data-en")
    if (text) {
      option.textContent = text
    }
  })
}

// Initialize hero slider
function initializeHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide")
  const indicators = document.querySelectorAll(".indicator")

  if (slides.length === 0) return

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index)
    })

    indicators.forEach((indicator, i) => {
      indicator.classList.toggle("active", i === index)
    })
  }

  // Auto-play slider
  heroSlideInterval = setInterval(() => {
    heroSlideIndex = (heroSlideIndex + 1) % slides.length
    showSlide(heroSlideIndex)
  }, 5000)

  // Pause on hover
  const heroSection = document.querySelector(".hero-section")
  if (heroSection) {
    heroSection.addEventListener("mouseenter", () => {
      clearInterval(heroSlideInterval)
    })

    heroSection.addEventListener("mouseleave", () => {
      heroSlideInterval = setInterval(() => {
        heroSlideIndex = (heroSlideIndex + 1) % slides.length
        showSlide(heroSlideIndex)
      }, 5000)
    })
  }
}

// Change slide function (for navigation buttons)
function changeSlide(direction) {
  const slides = document.querySelectorAll(".hero-slide")
  if (slides.length === 0) return

  heroSlideIndex = (heroSlideIndex + direction + slides.length) % slides.length

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === heroSlideIndex)
  })

  document.querySelectorAll(".indicator").forEach((indicator, i) => {
    indicator.classList.toggle("active", i === heroSlideIndex)
  })
}

// Current slide function (for indicators)
function currentSlide(index) {
  heroSlideIndex = index - 1
  changeSlide(0)
}

// Initialize testimonials slider
function initializeTestimonialsSlider() {
  const testimonials = document.querySelectorAll(".testimonial-card")

  if (testimonials.length === 0) return

  function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
      testimonial.classList.toggle("active", i === index)
    })
  }

  // Auto-play testimonials
  testimonialInterval = setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length
    showTestimonial(testimonialIndex)
  }, 6000)
}

// Change testimonial function
function changeTestimonial(direction) {
  const testimonials = document.querySelectorAll(".testimonial-card")
  if (testimonials.length === 0) return

  testimonialIndex = (testimonialIndex + direction + testimonials.length) % testimonials.length

  testimonials.forEach((testimonial, i) => {
    testimonial.classList.toggle("active", i === testimonialIndex)
  })
}

// Filter products based on selected criteria
function filterProducts() {
  const materialInput = document.querySelector('input[name="material"]:checked')
  const categoryInputs = document.querySelectorAll('input[name="category"]:checked')

  if (!materialInput) return

  const selectedMaterial = materialInput.value
  const selectedCategories = Array.from(categoryInputs).map((input) => input.value)

  if (selectedCategories.length === 0) {
    filteredProducts = []
  } else {
    filteredProducts = PRODUCTS_DATA.filter(
      (product) => product.material === selectedMaterial && selectedCategories.includes(product.category),
    )
  }

  // Update total products count
  if (totalProductsEl) {
    totalProductsEl.textContent = filteredProducts.length
  }

  currentPage = 1
  displayProducts()
  updateLoadMoreButton()
}

// Display products in the grid
function displayProducts() {
  if (!productsContainer) return

  const startIndex = 0
  const endIndex = currentPage * productsPerPage
  const productsToShow = filteredProducts.slice(startIndex, endIndex)

  if (currentPage === 1) {
    productsContainer.innerHTML = ""
  }

  if (productsToShow.length === 0 && currentPage === 1) {
    productsContainer.innerHTML = `
      <div class="col-12 text-center py-5">
        <div class="alert alert-info">
          <i class="fas fa-info-circle fa-2x mb-3"></i>
          <h5>${TRANSLATIONS[currentLanguage].noProducts}</h5>
          <p>${TRANSLATIONS[currentLanguage].tryOtherFilters}</p>
        </div>
      </div>
    `
    return
  }

  const newProducts = productsToShow.slice((currentPage - 1) * productsPerPage)

  newProducts.forEach((product, index) => {
    const productCard = createProductCard(product, index)
    productsContainer.appendChild(productCard)
  })

  // Animate new products
  setTimeout(() => {
    animateNewProducts()
  }, 100)
}

// Create product card element
function createProductCard(product, index) {
  const productDiv = document.createElement("div")
  productDiv.className = "product-card"
  productDiv.style.animationDelay = `${index * 0.1}s`

  const title = currentLanguage === "ar" ? product.title : product.titleEn || product.title
  const materialText = TRANSLATIONS[currentLanguage][product.material] || product.material
  const categoryText = TRANSLATIONS[currentLanguage][product.category] || product.category

  productDiv.innerHTML = `
    <div class="product-image-container">
      <img src="${product.img}" alt="${title}" class="product-image" loading="lazy">
      <div class="product-badge">${materialText}</div>
    </div>
    <div class="product-content">
      <h5 class="product-title">${title}</h5>
      <p class="product-category">${categoryText}</p>
      <div class="product-actions">
        <button class="product-btn outline" onclick="viewProductDetails('${product.id}')">
          <i class="fas fa-eye"></i>
          <span>${TRANSLATIONS[currentLanguage].viewDetails}</span>
        </button>
        <button class="product-btn primary" onclick="contactForProduct('${title.replace(/'/g, "\\'")}')">
          <i class="fas fa-phone"></i>
          <span>${TRANSLATIONS[currentLanguage].inquiry}</span>
        </button>
      </div>
    </div>
  `

  return productDiv
}

// Load more products
function loadMoreProducts() {
  if (isLoading || !loadMoreBtn) return

  isLoading = true
  loadMoreBtn.innerHTML = `<span class="loading"></span> ${TRANSLATIONS[currentLanguage].loading}`

  setTimeout(() => {
    currentPage++
    displayProducts()
    updateLoadMoreButton()
    isLoading = false
  }, 1000)
}

// Update load more button visibility
function updateLoadMoreButton() {
  if (!loadMoreBtn) return

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)

  if (currentPage >= totalPages || filteredProducts.length === 0) {
    loadMoreBtn.style.display = "none"
  } else {
    loadMoreBtn.style.display = "inline-block"
    loadMoreBtn.innerHTML = `<i class="fas fa-plus me-2"></i><span>${TRANSLATIONS[currentLanguage].loadMore}</span>`
  }
}

// Reset filters
function resetFilters() {
  // Reset material to wood
  const woodInput = document.querySelector('input[name="material"][value="wood"]')
  if (woodInput) {
    woodInput.checked = true
  }

  // Reset categories to bedroom only
  document.querySelectorAll('input[name="category"]').forEach((input) => {
    input.checked = input.value === "bedroom"
  })

  filterProducts()
}

// Handle scroll events
function handleScroll() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop

  // Show/hide scroll to top button
  if (topBtn) {
    if (scrollTop > 300) {
      topBtn.style.display = "block"
    } else {
      topBtn.style.display = "none"
    }
  }

  // Navbar background
  const navbar = document.querySelector(".glass-nav")
  if (navbar) {
    if (scrollTop > 50) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }
  }
}

// Scroll to top function
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
}

// Open WhatsApp
function openWhatsApp() {
  const message =
    currentLanguage === "ar" ? "مرحباً، أريد الاستفسار عن خدماتكم" : "Hello, I want to inquire about your services"
  const whatsappUrl = `https://wa.me/966501234567?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, "_blank")
}

// Setup navbar effects
function setupNavbarEffects() {
  const navLinks = document.querySelectorAll(".nav-link")

  // Update active nav link based on scroll position
  window.addEventListener("scroll", () => {
    let current = ""
    const sections = document.querySelectorAll("section[id]")

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 150
      const sectionHeight = section.clientHeight

      if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute("id")
      }
    })

    navLinks.forEach((link) => {
      link.classList.remove("active")
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active")
      }
    })
  })
}

// Animate stats when they come into view
function animateStatsOnScroll() {
  const statsSection = document.querySelector(".stats-section")
  const statNumbers = document.querySelectorAll(".stat-number[data-target]")

  if (!statsSection || statNumbers.length === 0) return

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        statNumbers.forEach((stat) => {
          animateNumber(stat)
        })
        observer.unobserve(entry.target)
      }
    })
  })

  observer.observe(statsSection)
}

// Animate number counting
function animateNumber(element) {
  const target = Number.parseInt(element.getAttribute("data-target"))
  if (isNaN(target)) return

  const duration = 2000
  const step = target / (duration / 16)
  let current = 0

  const timer = setInterval(() => {
    current += step
    if (current >= target) {
      current = target
      clearInterval(timer)
    }

    element.textContent = Math.floor(current) + (target >= 100 ? "+" : "")
  }, 16)
}

// Show success modal
function showSuccessModal() {
  const successModal = document.getElementById("successModal")
  if (successModal && typeof bootstrap !== "undefined") {
    const modal = new bootstrap.Modal(successModal)
    modal.show()
  } else {
    showNotification(TRANSLATIONS[currentLanguage].messageSent)
  }
}

// Setup scroll effects
function setupScrollEffects() {
  // Parallax effect for hero section
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const heroContent = document.querySelector(".hero-content")
    if (heroContent && scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.3}px)`
    }
  })
}

// Animate new products when they're added
function animateNewProducts() {
  const newProducts = document.querySelectorAll(".product-card:not(.animated)")
  newProducts.forEach((product, index) => {
    product.classList.add("animated")
    setTimeout(() => {
      product.style.opacity = "1"
      product.style.transform = "translateY(0)"
    }, index * 100)
  })
}

// Handle window resize
function handleResize() {
  // Recalculate any layout-dependent elements
  const floatingBtns = document.querySelectorAll(".floating-btn")

  if (window.innerWidth < 768) {
    // Mobile adjustments
    floatingBtns.forEach((btn) => {
      btn.style.width = "50px"
      btn.style.height = "50px"
    })
  } else {
    // Desktop adjustments
    floatingBtns.forEach((btn) => {
      btn.style.width = "60px"
      btn.style.height = "60px"
    })
  }
}

// Product interaction functions
function contactForProduct(productTitle) {
  const message = `${TRANSLATIONS[currentLanguage].whatsappInquiry}${productTitle}`
  const whatsappUrl = `https://wa.me/966501234567?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, "_blank")
}

// Utility functions
function showNotification(message) {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = "alert alert-success position-fixed"
  notification.style.cssText = `
    top: 100px;
    ${currentLanguage === "ar" ? "right" : "left"}: 20px;
    z-index: 9999;
    min-width: 300px;
    animation: slideIn 0.5s ease-out;
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    border-radius: 15px;
    border: none;
  `

  notification.innerHTML = `
    <i class="fas fa-check-circle me-2"></i>
    ${message}
    <button type="button" class="btn-close" onclick="this.parentElement.remove()"></button>
  `

  document.body.appendChild(notification)

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.style.animation = "slideOut 0.5s ease-out"
      setTimeout(() => notification.remove(), 500)
    }
  }, 5000)
}

function showError(message) {
  if (!productsContainer) return

  productsContainer.innerHTML = `
    <div class="col-12 text-center py-5">
      <div class="alert alert-danger">
        <i class="fas fa-exclamation-triangle fa-2x mb-3"></i>
        <h5>${TRANSLATIONS[currentLanguage].error}</h5>
        <p>${message}</p>
        <button class="btn btn-primary mt-3" onclick="loadProducts()">
          <i class="fas fa-redo me-2"></i>
          ${TRANSLATIONS[currentLanguage].retry}
        </button>
      </div>
    </div>
  `
}

// Product Details Modal Variables
let currentProductData = null
let currentGalleryIndex = 0
let productGallery = []

// Generate enhanced product data dynamically
function getEnhancedProductData(product) {
  return {
    ...product,
    gallery: [
      product.img,
      product.img.replace("text=", "text=Detail1+"),
      product.img.replace("text=", "text=Detail2+"),
      product.img.replace("text=", "text=Detail3+"),
    ],
    descriptionAr: getProductDescription(product, "ar"),
    descriptionEn: getProductDescription(product, "en"),
    features: getProductFeatures(product),
    specifications: getProductSpecifications(product),
  }
}

// Generate product description based on category and material
function getProductDescription(product, lang) {
  const descriptions = {
    ar: {
      bedroom: {
        wood: `غرفة نوم فاخرة مصنوعة من أجود أنواع الخشب الطبيعي، تتميز بالتصميم الأنيق والجودة العالية. تشمل سرير مزدوج، خزانة ملابس واسعة، وطاولة تسريح عملية. مصممة لتوفر الراحة والأناقة في آن واحد.`,
        aluminum: `غرفة نوم عصرية بتصميم مودرن مصنوعة من الألومنيوم عالي الجودة. تتميز بالمتانة ومقاومة الرطوبة والصدأ. تشمل جميع القطع الأساسية بتشطيبات عالية الجودة.`,
      },
      kitchen: {
        wood: `مطبخ خشبي فاخر مصمم بأحدث الطرق العصرية، يجمع بين الجمال والوظائف العملية. مصنوع من خشب عالي الجودة مع تشطيبات مقاومة للماء والحرارة. يشمل خزائن علوية وسفلية مع أدراج ذكية.`,
        aluminum: `مطبخ ألومنيوم عصري بتصميم أنيق ووظائف متقدمة. مقاوم للصدأ والرطوبة، سهل التنظيف والصيانة. يتميز بالمتانة والعمر الطويل مع تشطيبات عالية الجودة.`,
      },
      doors: {
        wood: `باب خشبي فاخر مصنوع من أجود أنواع الخشب الطبيعي، مع تصميمات منحوتة يدوياً. يتميز بالمتانة والجمال، مع عزل صوتي ممتاز وأمان عالي.`,
        aluminum: `باب ألومنيوم حديث بتصميم عصري وأمان متقدم. مقاوم للعوامل الجوية والصدأ، مع عزل حراري وصوتي ممتاز. سهل الصيانة ومتين للغاية.`,
      },
      tables: {
        wood: `طاولة خشبية أنيقة مصنوعة من خشب طبيعي عالي الجودة. تتميز بالتصميم الكلاسيكي الجميل والمتانة العالية. مناسبة للاستخدام اليومي مع لمسة من الأناقة.`,
        aluminum: `طاولة ألومنيوم عصرية بتصميم مودرن وعملي. خفيفة الوزن ومتينة، مقاومة للصدأ والخدوش. مناسبة للاستخدام الداخلي والخارجي.`,
      },
      decorations: {
        wood: `ديكور خشبي فاخر يضفي لمسة دافئة وأنيقة على المكان. مصنوع من خشب طبيعي عالي الجودة مع تشطيبات فنية متقنة. يناسب جميع أنواع الديكور الداخلي.`,
        aluminum: `ديكور ألومنيوم عصري بتصميم مبتكر وأنيق. يتميز بالخفة والمتانة، مع تشطيبات عالية الجودة. مقاوم للعوامل الجوية ومناسب للاستخدام الداخلي والخارجي.`,
      },
    },
    en: {
      bedroom: {
        wood: `Luxurious bedroom set made from the finest natural wood, featuring elegant design and high quality. Includes double bed, spacious wardrobe, and practical dressing table. Designed to provide comfort and elegance together.`,
        aluminum: `Modern bedroom set with contemporary design made from high-quality aluminum. Features durability and resistance to moisture and rust. Includes all essential pieces with high-quality finishes.`,
      },
      kitchen: {
        wood: `Luxury wooden kitchen designed with the latest modern methods, combining beauty and practical functions. Made from high-quality wood with water and heat-resistant finishes. Includes upper and lower cabinets with smart drawers.`,
        aluminum: `Modern aluminum kitchen with elegant design and advanced functions. Rust and moisture resistant, easy to clean and maintain. Features durability and long life with high-quality finishes.`,
      },
      doors: {
        wood: `Luxury wooden door made from the finest natural wood, with hand-carved designs. Features durability and beauty, with excellent sound insulation and high security.`,
        aluminum: `Modern aluminum door with contemporary design and advanced security. Weather and rust resistant, with excellent thermal and sound insulation. Easy to maintain and extremely durable.`,
      },
      tables: {
        wood: `Elegant wooden table made from high-quality natural wood. Features beautiful classic design and high durability. Suitable for daily use with a touch of elegance.`,
        aluminum: `Modern aluminum table with contemporary and practical design. Lightweight and durable, resistant to rust and scratches. Suitable for indoor and outdoor use.`,
      },
      decorations: {
        wood: `Luxury wooden decoration that adds a warm and elegant touch to the place. Made from high-quality natural wood with exquisite artistic finishes. Suitable for all types of interior decoration.`,
        aluminum: `Modern aluminum decoration with innovative and elegant design. Features lightness and durability, with high-quality finishes. Weather resistant and suitable for indoor and outdoor use.`,
      },
    },
  }

  return descriptions[lang][product.category][product.material] || descriptions[lang].bedroom.wood
}

// Generate product features
function getProductFeatures(product) {
  const features = {
    ar: {
      bedroom: {
        wood: [
          "خشب طبيعي عالي الجودة",
          "تصميم أنيق ومتين",
          "مقاوم للرطوبة والحشرات",
          "تشطيبات فاخرة ومتقنة",
          "سهولة في التنظيف والصيانة",
          "ضمان شامل لمدة سنتين",
        ],
        aluminum: [
          "ألومنيوم عالي الجودة",
          "مقاوم للصدأ والتآكل",
          "خفيف الوزن ومتين",
          "تشطيبات عصرية",
          "سهولة في التنظيف",
          "عمر افتراضي طويل",
        ],
      },
      kitchen: {
        wood: [
          "خشب مقاوم للماء والحرارة",
          "أدراج بنظام الإغلاق الناعم",
          "مساحات تخزين ذكية",
          "تصميم عملي وأنيق",
          "إكسسوارات عالية الجودة",
          "تركيب احترافي مجاني",
        ],
        aluminum: [
          "ألومنيوم مقاوم للحرارة",
          "سطح مضاد للبكتيريا",
          "تصميم مودرن وعملي",
          "سهولة في التنظيف",
          "مقاوم للخدوش",
          "صديق للبيئة",
        ],
      },
      doors: {
        wood: [
          "خشب صلب عالي الجودة",
          "عزل صوتي ممتاز",
          "أقفال أمان متقدمة",
          "تصميمات منحوتة يدوياً",
          "مقاوم للعوامل الجوية",
          "تركيب احترافي",
        ],
        aluminum: [
          "ألومنيوم مقوى",
          "عزل حراري وصوتي",
          "أنظمة أمان متطورة",
          "مقاوم للكسر",
          "تشطيبات متنوعة",
          "صيانة قليلة",
        ],
      },
      tables: {
        wood: [
          "خشب طبيعي متين",
          "تصميم كلاسيكي أنيق",
          "مقاوم للخدوش",
          "سطح مصقول ناعم",
          "ثبات عالي",
          "مناسب لجميع الأعمار",
        ],
        aluminum: [
          "ألومنيوم خفيف ومتين",
          "تصميم عصري",
          "مقاوم للصدأ",
          "سهل النقل",
          "مناسب للداخل والخارج",
          "ألوان متنوعة",
        ],
      },
      decorations: {
        wood: [
          "خشب طبيعي فاخر",
          "نحت يدوي متقن",
          "تشطيبات فنية راقية",
          "يضفي دفء على المكان",
          "تصميمات مخصصة",
          "جودة حرفية عالية",
        ],
        aluminum: [
          "ألومنيوم عالي الجودة",
          "تصميم مبتكر",
          "خفيف ومتين",
          "مقاوم للعوامل الجوية",
          "سهل التركيب",
          "صيانة بسيطة",
        ],
      },
    },
    en: {
      bedroom: {
        wood: [
          "High-quality natural wood",
          "Elegant and durable design",
          "Moisture and insect resistant",
          "Luxury and precise finishes",
          "Easy to clean and maintain",
          "Two-year comprehensive warranty",
        ],
        aluminum: [
          "High-quality aluminum",
          "Rust and corrosion resistant",
          "Lightweight and durable",
          "Modern finishes",
          "Easy to clean",
          "Long lifespan",
        ],
      },
      kitchen: {
        wood: [
          "Water and heat resistant wood",
          "Soft-close drawer system",
          "Smart storage spaces",
          "Practical and elegant design",
          "High-quality accessories",
          "Free professional installation",
        ],
        aluminum: [
          "Heat-resistant aluminum",
          "Antibacterial surface",
          "Modern and practical design",
          "Easy to clean",
          "Scratch resistant",
          "Environmentally friendly",
        ],
      },
      doors: {
        wood: [
          "High-quality solid wood",
          "Excellent sound insulation",
          "Advanced security locks",
          "Hand-carved designs",
          "Weather resistant",
          "Professional installation",
        ],
        aluminum: [
          "Reinforced aluminum",
          "Thermal and sound insulation",
          "Advanced security systems",
          "Break resistant",
          "Various finishes",
          "Low maintenance",
        ],
      },
      tables: {
        wood: [
          "Durable natural wood",
          "Elegant classic design",
          "Scratch resistant",
          "Smooth polished surface",
          "High stability",
          "Suitable for all ages",
        ],
        aluminum: [
          "Lightweight and durable aluminum",
          "Modern design",
          "Rust resistant",
          "Easy to move",
          "Indoor and outdoor suitable",
          "Various colors",
        ],
      },
      decorations: {
        wood: [
          "Luxury natural wood",
          "Precise hand carving",
          "Fine artistic finishes",
          "Adds warmth to space",
          "Custom designs",
          "High craftsmanship quality",
        ],
        aluminum: [
          "High-quality aluminum",
          "Innovative design",
          "Lightweight and durable",
          "Weather resistant",
          "Easy installation",
          "Simple maintenance",
        ],
      },
    },
  }

  return features.ar[product.category][product.material] || features.ar.bedroom.wood
}

// Generate product specifications
function getProductSpecifications(product) {
  const specs = {
    bedroom: {
      wood: [
        { labelAr: "المادة", labelEn: "Material", valueAr: "خشب طبيعي", valueEn: "Natural Wood" },
        { labelAr: "الأبعاد", labelEn: "Dimensions", valueAr: "200×180×60 سم", valueEn: "200×180×60 cm" },
        { labelAr: "اللون", labelEn: "Color", valueAr: "بني طبيعي", valueEn: "Natural Brown" },
        { labelAr: "الوزن", labelEn: "Weight", valueAr: "150 كيلو", valueEn: "150 kg" },
        { labelAr: "الضمان", labelEn: "Warranty", valueAr: "سنتان", valueEn: "2 Years" },
        { labelAr: "التركيب", labelEn: "Installation", valueAr: "مجاني", valueEn: "Free" },
      ],
      aluminum: [
        { labelAr: "المادة", labelEn: "Material", valueAr: "ألومنيوم", valueEn: "Aluminum" },
        { labelAr: "الأبعاد", labelEn: "Dimensions", valueAr: "200×180×60 سم", valueEn: "200×180×60 cm" },
        { labelAr: "اللون", labelEn: "Color", valueAr: "رمادي معدني", valueEn: "Metallic Gray" },
        { labelAr: "الوزن", labelEn: "Weight", valueAr: "80 كيلو", valueEn: "80 kg" },
        { labelAr: "الضمان", labelEn: "Warranty", valueAr: "سنتان", valueEn: "2 Years" },
        { labelAr: "التركيب", labelEn: "Installation", valueAr: "مجاني", valueEn: "Free" },
      ],
    },
    kitchen: {
      wood: [
        { labelAr: "المادة", labelEn: "Material", valueAr: "خشب مقاوم للماء", valueEn: "Water-resistant Wood" },
        { labelAr: "الطول", labelEn: "Length", valueAr: "3 متر", valueEn: "3 meters" },
        { labelAr: "العمق", labelEn: "Depth", valueAr: "60 سم", valueEn: "60 cm" },
        { labelAr: "الارتفاع", labelEn: "Height", valueAr: "220 سم", valueEn: "220 cm" },
        { labelAr: "عدد الخزائن", labelEn: "Cabinets", valueAr: "12 خزانة", valueEn: "12 Cabinets" },
        { labelAr: "التركيب", labelEn: "Installation", valueAr: "مجاني", valueEn: "Free" },
      ],
      aluminum: [
        { labelAr: "المادة", labelEn: "Material", valueAr: "ألومنيوم مقوى", valueEn: "Reinforced Aluminum" },
        { labelAr: "الطول", labelEn: "Length", valueAr: "3 متر", valueEn: "3 meters" },
        { labelAr: "العمق", labelEn: "Depth", valueAr: "60 سم", valueEn: "60 cm" },
        { labelAr: "الارتفاع", labelEn: "Height", valueAr: "220 سم", valueEn: "220 cm" },
        { labelAr: "عدد الخزائن", labelEn: "Cabinets", valueAr: "12 خزانة", valueEn: "12 Cabinets" },
        { labelAr: "التركيب", labelEn: "Installation", valueAr: "مجاني", valueEn: "Free" },
      ],
    },
    doors: {
      wood: [
        { labelAr: "المادة", labelEn: "Material", valueAr: "خشب صلب", valueEn: "Solid Wood" },
        { labelAr: "الارتفاع", labelEn: "Height", valueAr: "210 سم", valueEn: "210 cm" },
        { labelAr: "العرض", labelEn: "Width", valueAr: "90 سم", valueEn: "90 cm" },
        { labelAr: "السماكة", labelEn: "Thickness", valueAr: "5 سم", valueEn: "5 cm" },
        { labelAr: "نوع القفل", labelEn: "Lock Type", valueAr: "قفل أمان", valueEn: "Security Lock" },
        { labelAr: "التركيب", labelEn: "Installation", valueAr: "مجاني", valueEn: "Free" },
      ],
      aluminum: [
        { labelAr: "المادة", labelEn: "Material", valueAr: "ألومنيوم مقوى", valueEn: "Reinforced Aluminum" },
        { labelAr: "الارتفاع", labelEn: "Height", valueAr: "210 سم", valueEn: "210 cm" },
        { labelAr: "العرض", labelEn: "Width", valueAr: "90 سم", valueEn: "90 cm" },
        { labelAr: "السماكة", labelEn: "Thickness", valueAr: "3 سم", valueEn: "3 cm" },
        { labelAr: "نوع القفل", labelEn: "Lock Type", valueAr: "قفل إلكتروني", valueEn: "Electronic Lock" },
        { labelAr: "التركيب", labelEn: "Installation", valueAr: "مجاني", valueEn: "Free" },
      ],
    },
    tables: {
      wood: [
        { labelAr: "المادة", labelEn: "Material", valueAr: "خشب طبيعي", valueEn: "Natural Wood" },
        { labelAr: "الطول", labelEn: "Length", valueAr: "150 سم", valueEn: "150 cm" },
        { labelAr: "العرض", labelEn: "Width", valueAr: "90 سم", valueEn: "90 cm" },
        { labelAr: "الارتفاع", labelEn: "Height", valueAr: "75 سم", valueEn: "75 cm" },
        { labelAr: "الوزن", labelEn: "Weight", valueAr: "45 كيلو", valueEn: "45 kg" },
        { labelAr: "عدد الأشخاص", labelEn: "Capacity", valueAr: "6 أشخاص", valueEn: "6 People" },
      ],
      aluminum: [
        { labelAr: "المادة", labelEn: "Material", valueAr: "ألومنيوم", valueEn: "Aluminum" },
        { labelAr: "الطول", labelEn: "Length", valueAr: "150 سم", valueEn: "150 cm" },
        { labelAr: "العمق", labelEn: "Depth", valueAr: "60 سم", valueEn: "60 cm" },
        { labelAr: "الارتفاع", labelEn: "Height", valueAr: "75 سم", valueEn: "75 cm" },
        { labelAr: "الوزن", labelEn: "Weight", valueAr: "25 كيلو", valueEn: "25 kg" },
        { labelAr: "عدد الأشخاص", labelEn: "Capacity", valueAr: "6 أشخاص", valueEn: "6 People" },
      ],
    },
    decorations: {
      wood: [
        { labelAr: "المادة", labelEn: "Material", valueAr: "خشب منحوت", valueEn: "Carved Wood" },
        { labelAr: "الأبعاد", labelEn: "Dimensions", valueAr: "120×80×5 سم", valueEn: "120×80×5 cm" },
        { labelAr: "النوع", labelEn: "Type", valueAr: "ديكور جداري", valueEn: "Wall Decoration" },
        { labelAr: "التشطيب", labelEn: "Finish", valueAr: "لاكيه طبيعي", valueEn: "Natural Lacquer" },
        { labelAr: "التركيب", labelEn: "Installation", valueAr: "مجاني", valueEn: "Free" },
        { labelAr: "الصيانة", labelEn: "Maintenance", valueAr: "بسيطة", valueEn: "Simple" },
      ],
      aluminum: [
        { labelAr: "المادة", labelEn: "Material", valueAr: "ألومنيوم مشكل", valueEn: "Formed Aluminum" },
        { labelAr: "الأبعاد", labelEn: "Dimensions", valueAr: "120×80×3 سم", valueEn: "120×80×3 cm" },
        { labelAr: "النوع", labelEn: "Type", valueAr: "ديكور حديث", valueEn: "Modern Decoration" },
        { labelAr: "التشطيب", labelEn: "Finish", valueAr: "مؤكسد ملون", valueEn: "Colored Anodized" },
        { labelAr: "التركيب", labelEn: "Installation", valueAr: "مجاني", valueEn: "Free" },
        { labelAr: "الصيانة", labelEn: "Maintenance", valueAr: "لا تحتاج", valueEn: "No Need" },
      ],
    },
  }

  return specs[product.category][product.material] || specs.bedroom.wood
}

// Show product details modal - FIXED VERSION
function viewProductDetails(productId) {
  // Find product by ID first, then by title as fallback
  let product = PRODUCTS_DATA.find((p) => p.id === productId)

  if (!product) {
    // Fallback: search by title (for backward compatibility)
    product = PRODUCTS_DATA.find((p) => p.title === productId || p.titleEn === productId)
  }

  if (!product) {
    showNotification(TRANSLATIONS[currentLanguage].error)
    return
  }

  // Generate enhanced data dynamically
  const enhancedProduct = getEnhancedProductData(product)

  currentProductData = enhancedProduct
  productGallery = enhancedProduct.gallery
  currentGalleryIndex = 0

  // Show modal with loading
  const modal = new bootstrap.Modal(document.getElementById("productModal"))
  showModalLoading()
  modal.show()

  // Load product data after a short delay for smooth animation
  setTimeout(() => {
    loadProductData(enhancedProduct)
  }, 300)
}

// Show loading in modal
function showModalLoading() {
  const modalBody = document.querySelector(".product-modal-body")
  if (modalBody) {
    modalBody.innerHTML = `
      <div class="modal-loading">
        <div class="loading-spinner"></div>
      </div>
    `
  }
}

// Load product data into modal
function loadProductData(product) {
  const title = currentLanguage === "ar" ? product.title : product.titleEn || product.title
  const description = currentLanguage === "ar" ? product.descriptionAr : product.descriptionEn
  const materialText = TRANSLATIONS[currentLanguage][product.material]
  const categoryText = TRANSLATIONS[currentLanguage][product.category]

  // Update modal title
  const modalTitle = document.getElementById("productModalTitle")
  if (modalTitle) {
    modalTitle.textContent = title
  }

  // Restore modal body structure
  const modalBody = document.querySelector(".product-modal-body")
  if (modalBody) {
    modalBody.innerHTML = `
      <div class="container-fluid">
        <div class="row g-0">
          <!-- Product Images Gallery -->
          <div class="col-lg-7">
            <div class="product-gallery">
              <div class="main-image-container">
                <img id="mainProductImage" src="${productGallery[0]}" alt="${title}" class="main-product-image">
                <div class="image-overlay">
                  <button class="zoom-btn" onclick="toggleImageZoom()">
                    <i class="fas fa-search-plus"></i>
                  </button>
                  <button class="fullscreen-btn" onclick="openImageFullscreen()">
                    <i class="fas fa-expand"></i>
                  </button>
                </div>
                <div class="gallery-nav">
                  <button class="gallery-nav-btn prev" onclick="changeGalleryImage(-1)">
                    <i class="fas fa-chevron-left"></i>
                  </button>
                  <button class="gallery-nav-btn next" onclick="changeGalleryImage(1)">
                    <i class="fas fa-chevron-right"></i>
                  </button>
                </div>
              </div>
              <div class="thumbnail-gallery">
                <div class="thumbnail-container" id="thumbnailContainer">
                  ${productGallery
                    .map(
                      (img, index) => `
                    <div class="thumbnail-item ${index === 0 ? "active" : ""}" onclick="selectGalleryImage(${index})">
                      <img src="${img}" alt="صورة ${index + 1}">
                    </div>
                  `,
                    )
                    .join("")}
                </div>
              </div>
            </div>
          </div>
          
          <!-- Product Details -->
          <div class="col-lg-5">
            <div class="product-details">
              <div class="product-header">
                <div class="product-badge-container">
                  <span class="product-material-badge">${materialText}</span>
                  <span class="product-category-badge">${categoryText}</span>
                </div>
                <h2 class="product-title">${title}</h2>
                <div class="product-rating">
                  <div class="stars">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                  </div>
                  <span class="rating-text">${currentLanguage === "ar" ? "(تقييم 5 نجوم)" : "(5 Star Rating)"}</span>
                </div>
              </div>
              
              <div class="product-description">
                <h4>${currentLanguage === "ar" ? "وصف المنتج" : "Product Description"}</h4>
                <p>${description}</p>
              </div>
              
              <div class="product-features">
                <h4>${currentLanguage === "ar" ? "المميزات" : "Features"}</h4>
                <ul>
                  ${product.features.map((feature) => `<li>${feature}</li>`).join("")}
                </ul>
              </div>
              
              <div class="product-specifications">
                <h4>${currentLanguage === "ar" ? "المواصفات" : "Specifications"}</h4>
                <div class="specs-grid">
                  ${product.specifications
                    .map(
                      (spec) => `
                    <div class="spec-item">
                      <div class="spec-label">${currentLanguage === "ar" ? spec.labelAr : spec.labelEn}</div>
                      <div class="spec-value">${currentLanguage === "ar" ? spec.valueAr : spec.valueEn}</div>
                    </div>
                  `,
                    )
                    .join("")}
                </div>
              </div>
              
              <div class="product-actions">
                <button class="btn btn-primary btn-lg product-action-btn" onclick="requestQuote()">
                  <i class="fas fa-calculator me-2"></i>
                  <span>${currentLanguage === "ar" ? "طلب عرض سعر" : "Request Quote"}</span>
                </button>
                <button class="btn btn-success btn-lg product-action-btn" onclick="contactWhatsApp()">
                  <i class="fab fa-whatsapp me-2"></i>
                  <span>${currentLanguage === "ar" ? "تواصل واتساب" : "WhatsApp Contact"}</span>
                </button>
                <button class="btn btn-outline-primary btn-lg product-action-btn" onclick="shareProduct()">
                  <i class="fas fa-share-alt me-2"></i>
                  <span>${currentLanguage === "ar" ? "مشاركة" : "Share"}</span>
                </button>
              </div>
              
              <div class="product-guarantee">
                <div class="guarantee-item">
                  <i class="fas fa-shield-alt"></i>
                  <span>${currentLanguage === "ar" ? "ضمان شامل لمدة سنتين" : "2 Years Full Warranty"}</span>
                </div>
                <div class="guarantee-item">
                  <i class="fas fa-truck"></i>
                  <span>${currentLanguage === "ar" ? "توصيل وتركيب مجاني" : "Free Delivery & Installation"}</span>
                </div>
                <div class="guarantee-item">
                  <i class="fas fa-tools"></i>
                  <span>${currentLanguage === "ar" ? "صيانة دورية مجانية" : "Free Maintenance"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `

    // Add animation classes
    const gallery = document.querySelector(".product-gallery")
    const details = document.querySelector(".product-details")
    if (gallery) gallery.classList.add("fade-in")
    if (details) details.classList.add("slide-up")
  }
}

// Gallery navigation functions
function changeGalleryImage(direction) {
  currentGalleryIndex = (currentGalleryIndex + direction + productGallery.length) % productGallery.length
  updateGalleryImage()
}

function selectGalleryImage(index) {
  currentGalleryIndex = index
  updateGalleryImage()
}

function updateGalleryImage() {
  const mainImage = document.getElementById("mainProductImage")
  const thumbnails = document.querySelectorAll(".thumbnail-item")

  if (mainImage) {
    mainImage.src = productGallery[currentGalleryIndex]
    mainImage.classList.remove("zoomed")
  }

  thumbnails.forEach((thumb, index) => {
    thumb.classList.toggle("active", index === currentGalleryIndex)
  })
}

// Image zoom and fullscreen functions
function toggleImageZoom() {
  const mainImage = document.getElementById("mainProductImage")
  const zoomBtn = document.querySelector(".zoom-btn i")

  if (mainImage && mainImage.classList.contains("zoomed")) {
    mainImage.classList.remove("zoomed")
    if (zoomBtn) zoomBtn.className = "fas fa-search-plus"
  } else if (mainImage) {
    mainImage.classList.add("zoomed")
    if (zoomBtn) zoomBtn.className = "fas fa-search-minus"
  }
}

function openImageFullscreen() {
  const fullscreenImage = document.getElementById("fullscreenImage")
  const currentImage = document.getElementById("mainProductImage")

  if (fullscreenImage && currentImage) {
    fullscreenImage.src = currentImage.src
    const modal = new bootstrap.Modal(document.getElementById("fullscreenModal"))
    modal.show()
  }
}

// Product action functions
function requestQuote() {
  const modal = new bootstrap.Modal(document.getElementById("quoteModal"))
  modal.show()

  // Setup quote form
  const quoteForm = document.getElementById("quoteForm")
  if (quoteForm) {
    quoteForm.onsubmit = function (e) {
      e.preventDefault()

      const formData = new FormData(this)
      const messageData = {
        name: formData.get("name") || this.querySelector('input[type="text"]').value,
        phone: formData.get("phone") || this.querySelector('input[type="tel"]').value,
        email: formData.get("email") || this.querySelector('input[type="email"]').value,
        quantity: formData.get("quantity") || this.querySelector('input[type="number"]').value,
        city: formData.get("city") || this.querySelector("select").value,
        message: formData.get("message") || this.querySelector("textarea").value,
        productName: currentProductData
          ? currentLanguage === "ar"
            ? currentProductData.title
            : currentProductData.titleEn
          : "",
      }

      // Show loading state
      const submitBtn = this.querySelector('button[type="submit"]')
      const originalText = submitBtn.innerHTML
      submitBtn.innerHTML = `<span class="loading"></span> ${TRANSLATIONS[currentLanguage].sending}`
      submitBtn.disabled = true

      // Save message and simulate form submission
      setTimeout(() => {
        addMessage(messageData, "quote") // Add message to admin's view

        showNotification(TRANSLATIONS[currentLanguage].messageSent)
        bootstrap.Modal.getInstance(document.getElementById("quoteModal")).hide()
        this.reset()
        submitBtn.innerHTML = originalText
        submitBtn.disabled = false
      }, 2000)
    }
  }
}

function contactWhatsApp() {
  if (currentProductData) {
    const productName =
      currentLanguage === "ar" ? currentProductData.title : currentProductData.titleEn || currentProductData.title
    const message = `${TRANSLATIONS[currentLanguage].whatsappInquiry}${productName}`
    const whatsappUrl = `https://wa.me/966501234567?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }
}

function shareProduct() {
  if (currentProductData && navigator.share) {
    const productName =
      currentLanguage === "ar" ? currentProductData.title : currentProductData.titleEn || currentProductData.title
    navigator.share({
      title: productName,
      text: `${currentLanguage === "ar" ? "شاهد هذا المنتج الرائع من نجار الدار" : "Check out this amazing product from Najjar Al-Dar"}`,
      url: window.location.href,
    })
  } else {
    // Fallback for browsers that don't support Web Share API
    const productName =
      currentLanguage === "ar" ? currentProductData.title : currentProductData.titleEn || currentProductData.title
    const text = `${currentLanguage === "ar" ? "شاهد هذا المنتج الرائع من نجار الدار" : "Check out this amazing product from Najjar Al-Dar"}: ${productName}`

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        showNotification(currentLanguage === "ar" ? "تم نسخ الرابط" : "Link copied")
      })
    } else {
      showNotification(currentLanguage === "ar" ? "المشاركة غير متاحة" : "Sharing not available")
    }
  }
}

// Admin System Variables
let isAdminLoggedIn = false
const adminProducts = [...PRODUCTS_DATA]
let currentEditingProduct = null
let productToDelete = null

// Admin credentials
const ADMIN_CREDENTIALS = {
  email: "admin@gmail.com",
  password: "admin56",
}

// Admin Functions
function showAdminLogin() {
  const modal = new bootstrap.Modal(document.getElementById("adminLoginModal"))
  modal.show()

  // Setup login form
  const loginForm = document.getElementById("adminLoginForm")
  if (loginForm) {
    loginForm.onsubmit = (e) => {
      e.preventDefault()

      const email = document.getElementById("adminEmail").value
      const password = document.getElementById("adminPassword").value

      if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        isAdminLoggedIn = true
        bootstrap.Modal.getInstance(document.getElementById("adminLoginModal")).hide()
        showAdminDashboard()
        showAdminMessage("تم تسجيل الدخول بنجاح!", "success")
      } else {
        showAdminMessage("بيانات الدخول غير صحيحة!", "error")
      }
    }
  }
}

function showAdminDashboard() {
  if (!isAdminLoggedIn) {
    showAdminLogin()
    return
  }

  const modal = new bootstrap.Modal(document.getElementById("adminDashboardModal"))
  modal.show()

  // Update admin button
  const adminBtn = document.getElementById("adminBtn")
  if (adminBtn) {
    adminBtn.innerHTML = `
      <i class="fas fa-tachometer-alt"></i>
      <span data-ar="لوحة التحكم" data-en="Dashboard">لوحة التحكم</span>
    `
    adminBtn.onclick = showAdminDashboard
  }

  // Load admin data
  loadAdminProducts()
  updateAdminStats()
  setupAdminFilters()
}

function loadAdminProducts() {
  const container = document.getElementById("adminProductsList")
  if (!container) return

  // Show loading
  container.innerHTML = `
    <div class="admin-loading">
      <div class="spinner"></div>
    </div>
  `

  setTimeout(() => {
    displayAdminProducts()
  }, 500)
}

function displayAdminProducts() {
  const container = document.getElementById("adminProductsList")
  if (!container) return

  const materialFilter = document.getElementById("adminMaterialFilter")?.value || "all"
  const categoryFilter = document.getElementById("adminCategoryFilter")?.value || "all"

  let filteredProducts = adminProducts

  if (materialFilter !== "all") {
    filteredProducts = filteredProducts.filter((p) => p.material === materialFilter)
  }

  if (categoryFilter !== "all") {
    filteredProducts = filteredProducts.filter((p) => p.category === categoryFilter)
  }

  if (filteredProducts.length === 0) {
    container.innerHTML = `
      <div class="admin-empty-state">
        <i class="fas fa-box-open"></i>
        <h4 data-ar="لا توجد منتجات" data-en="No Products Found">لا توجد منتجات</h4>
        <p data-ar="ابدأ بإضافة منتج جديد" data-en="Start by adding a new product">ابدأ بإضافة منتج جديد</p>
      </div>
    `
    return
  }

  container.innerHTML = `
    <div class="admin-search">
      <input type="text" class="form-control" placeholder="${currentLanguage === "ar" ? "البحث في المنتجات..." : "Search products..."}" onkeyup="searchAdminProducts(this.value)">
    </div>
    <div class="admin-product-grid">
      ${filteredProducts.map((product) => createAdminProductCard(product)).join("")}
    </div>
  `
}

function createAdminProductCard(product) {
  const title = currentLanguage === "ar" ? product.title : product.titleEn || product.title
  const materialText = TRANSLATIONS[currentLanguage][product.material]
  const categoryText = TRANSLATIONS[currentLanguage][product.category]

  return `
    <div class="admin-product-card d-flex p-3">
      <img src="${product.img}" alt="${title}" class="admin-product-image me-3">
      <div class="admin-product-info">
        <h6 class="admin-product-title">${title}</h6>
        <div class="admin-product-meta">
          <span class="admin-badge material-${product.material}">${materialText}</span>
          <span class="admin-badge category">${categoryText}</span>
        </div>
        <small class="text-muted">ID: ${product.id || "N/A"}</small>
      </div>
      <div class="admin-product-actions">
        <button class="admin-action-btn view" onclick="viewProductDetails('${product.id}')">
          <i class="fas fa-eye"></i>
          <span data-ar="عرض" data-en="View">عرض</span>
        </button>
        <button class="admin-action-btn edit" onclick="editProduct('${product.id}')">
          <i class="fas fa-edit"></i>
          <span data-ar="تعديل" data-en="Edit">تعديل</span>
        </button>
        <button class="admin-action-btn delete" onclick="deleteProduct('${product.id}')">
          <i class="fas fa-trash"></i>
          <span data-ar="حذف" data-en="Delete">حذف</span>
        </button>
      </div>
    </div>
  `
}

function updateAdminStats() {
  const totalCount = adminProducts.length
  const woodCount = adminProducts.filter((p) => p.material === "wood").length
  const aluminumCount = adminProducts.filter((p) => p.material === "aluminum").length

  const totalEl = document.getElementById("totalProductsCount")
  const woodEl = document.getElementById("woodProductsCount")
  const aluminumEl = document.getElementById("aluminumProductsCount")

  if (totalEl) totalEl.textContent = totalCount
  if (woodEl) woodEl.textContent = woodCount
  if (aluminumEl) aluminumEl.textContent = aluminumCount
}

function setupAdminFilters() {
  const materialFilter = document.getElementById("adminMaterialFilter")
  const categoryFilter = document.getElementById("adminCategoryFilter")

  if (materialFilter) {
    materialFilter.onchange = displayAdminProducts
  }

  if (categoryFilter) {
    categoryFilter.onchange = displayAdminProducts
  }
}

function searchAdminProducts(query) {
  const cards = document.querySelectorAll(".admin-product-card")

  cards.forEach((card) => {
    const title = card.querySelector(".admin-product-title").textContent.toLowerCase()
    const isVisible = title.includes(query.toLowerCase())
    card.style.display = isVisible ? "flex" : "none"
  })
}

function showAddProductForm() {
  currentEditingProduct = null

  // Reset form
  const form = document.getElementById("productForm")
  if (form) {
    form.reset()
    const idField = document.getElementById("productId")
    if (idField) idField.value = ""
  }

  // Update modal title
  const titleEl = document.getElementById("productFormTitle")
  if (titleEl) {
    titleEl.innerHTML = `
      <i class="fas fa-plus me-2"></i>
      <span data-ar="إضافة منتج جديد" data-en="Add New Product">إضافة منتج جديد</span>
    `
  }

  const modal = new bootstrap.Modal(document.getElementById("productFormModal"))
  modal.show()

  // Setup form submission
  setupProductForm()
}

function editProduct(productId) {
  const product = adminProducts.find((p) => p.id === productId)
  if (!product) return

  currentEditingProduct = product

  // Fill form with product data
  const fields = {
    productId: product.id || "",
    productTitleAr: product.title,
    productTitleEn: product.titleEn || "",
    productMaterial: product.material,
    productCategory: product.category,
    productImage: product.img,
    productDescriptionAr: product.descriptionAr || "",
    productDescriptionEn: product.descriptionEn || "",
  }

  Object.keys(fields).forEach((fieldId) => {
    const field = document.getElementById(fieldId)
    if (field) field.value = fields[fieldId]
  })

  // Update modal title
  const titleEl = document.getElementById("productFormTitle")
  if (titleEl) {
    titleEl.innerHTML = `
      <i class="fas fa-edit me-2"></i>
      <span data-ar="تعديل المنتج" data-en="Edit Product">تعديل المنتج</span>
    `
  }

  const modal = new bootstrap.Modal(document.getElementById("productFormModal"))
  modal.show()

  // Setup form submission
  setupProductForm()
}

function setupProductForm() {
  const form = document.getElementById("productForm")
  if (!form) return

  form.onsubmit = function (e) {
    e.preventDefault()

    const formData = new FormData(this)
    const productData = {
      id: formData.get("productId") || Date.now().toString(),
      title: formData.get("title"),
      titleEn: formData.get("titleEn"),
      material: formData.get("material"),
      category: formData.get("category"),
      img: formData.get("img"),
      descriptionAr: formData.get("descriptionAr"),
      descriptionEn: formData.get("descriptionEn"),
    }

    // Show loading
    const submitBtn = this.querySelector('button[type="submit"]')
    const originalText = submitBtn.innerHTML
    submitBtn.innerHTML = `<span class="loading"></span> ${TRANSLATIONS[currentLanguage].sending}`
    submitBtn.disabled = true

    setTimeout(() => {
      if (currentEditingProduct) {
        // Update existing product
        const index = adminProducts.findIndex((p) => p.id === currentEditingProduct.id)
        if (index !== -1) {
          adminProducts[index] = { ...adminProducts[index], ...productData }
          showAdminMessage("تم تحديث المنتج بنجاح!", "success")
        }
      } else {
        // Add new product
        adminProducts.push(productData)
        showAdminMessage("تم إضافة المنتج بنجاح!", "success")
      }

      // Update global products data
      PRODUCTS_DATA.length = 0
      PRODUCTS_DATA.push(...adminProducts)

      // Refresh displays
      loadAdminProducts()
      updateAdminStats()
      filterProducts() // Update main gallery

      // Close modal
      bootstrap.Modal.getInstance(document.getElementById("productFormModal")).hide()

      // Reset button
      submitBtn.innerHTML = originalText
      submitBtn.disabled = false
    }, 1000)
  }
}

function deleteProduct(productId) {
  const product = adminProducts.find((p) => p.id === productId)
  if (!product) return

  productToDelete = product

  const modal = new bootstrap.Modal(document.getElementById("deleteConfirmModal"))
  modal.show()
}

function confirmDeleteProduct() {
  if (!productToDelete) return

  // Remove from admin products
  const index = adminProducts.findIndex((p) => p.id === productToDelete.id)
  if (index !== -1) {
    adminProducts.splice(index, 1)

    // Update global products data
    PRODUCTS_DATA.length = 0
    PRODUCTS_DATA.push(...adminProducts)

    // Refresh displays
    loadAdminProducts()
    updateAdminStats()
    filterProducts() // Update main gallery

    showAdminMessage("تم حذف المنتج بنجاح!", "success")
  }

  // Close modal
  bootstrap.Modal.getInstance(document.getElementById("deleteConfirmModal")).hide()
  productToDelete = null
}

function logoutAdmin() {
  isAdminLoggedIn = false

  // Reset admin button
  const adminBtn = document.getElementById("adminBtn")
  if (adminBtn) {
    adminBtn.innerHTML = `
      <i class="fas fa-user-shield"></i>
      <span data-ar="إدارة" data-en="Admin">إدارة</span>
    `
    adminBtn.onclick = showAdminLogin
  }

  // Close dashboard
  bootstrap.Modal.getInstance(document.getElementById("adminDashboardModal")).hide()

  showAdminMessage("تم تسجيل الخروج بنجاح!", "success")
}

function showAdminMessage(message, type) {
  const messageEl = document.createElement("div")
  messageEl.className = `admin-message ${type}`
  messageEl.innerHTML = `
    <div class="d-flex align-items-center">
      <i class="fas fa-${type === "success" ? "check-circle" : "exclamation-triangle"} me-2"></i>
      <span>${message}</span>
      <button type="button" class="btn-close ms-auto" onclick="this.parentElement.parentElement.remove()"></button>
    </div>
  `

  document.body.appendChild(messageEl)

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (messageEl.parentElement) {
      messageEl.remove()
    }
  }, 5000)
}

// Messages System Variables
let adminMessages = []
let currentReplyingMessage = null
let currentMessageFilter = "all"

// Initialize messages system
function initializeMessagesSystem() {
  // Load messages from localStorage
  const savedAdminMessages = localStorage.getItem("adminMessages")

  if (savedAdminMessages) {
    adminMessages = JSON.parse(savedAdminMessages)
  }

  updateMessageCounts()
}

// Save messages to localStorage
function saveMessages() {
  localStorage.setItem("adminMessages", JSON.stringify(adminMessages))
}

// Add new message
function addMessage(messageData, type = "contact") {
  const message = {
    id: Date.now().toString(),
    type: type, // 'contact' or 'quote'
    name: messageData.name,
    phone: messageData.phone,
    email: messageData.email,
    service: messageData.service || "",
    message: messageData.message,
    productName: messageData.productName || "",
    quantity: messageData.quantity || "",
    city: messageData.city || "",
    timestamp: new Date().toISOString(),
    status: "unread", // Always unread when new
    reply: null,
    replyTimestamp: null,
  }

  adminMessages.unshift(message) // Add to the beginning for new messages to appear first
  saveMessages()
  updateMessageCounts()

  // Show notification to admin if logged in
  if (isAdminLoggedIn) {
    showAdminMessage(`رسالة جديدة من ${message.name}`, "info")
    if (document.getElementById("messagesTab")?.classList.contains("active")) {
      displayAdminMessages() // Refresh messages if admin is on messages tab
    }
  }

  return message.id
}

// Update contact form to save messages
function setupContactForm() {
  const contactForm = document.getElementById("contactForm")
  if (!contactForm) return

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault()

    // Get form data
    const formData = new FormData(this)
    const messageData = {
      name: formData.get("name") || this.querySelector('input[type="text"]').value,
      phone: formData.get("phone") || this.querySelector('input[type="tel"]').value,
      email: formData.get("email") || this.querySelector('input[type="email"]').value,
      service: formData.get("service") || this.querySelector("select").value,
      message: formData.get("message") || this.querySelector("textarea").value,
    }

    // Show loading state
    const submitBtn = this.querySelector(".submit-btn")
    if (!submitBtn) return

    const originalText = submitBtn.innerHTML
    submitBtn.innerHTML = `<span class="loading"></span> ${TRANSLATIONS[currentLanguage].sending}`
    submitBtn.disabled = true

    // Save message and simulate form submission
    setTimeout(() => {
      addMessage(messageData, "contact") // Add message to admin's view

      showSuccessModal()
      this.reset()
      submitBtn.innerHTML = originalText
      submitBtn.disabled = false
    }, 2000)
  })
}

// Show admin messages
function showAdminMessages() {
  if (!isAdminLoggedIn) return

  // Update active tab
  document.querySelectorAll(".admin-nav-btn").forEach((btn) => btn.classList.remove("active"))
  const messagesTab = document.getElementById("messagesTab")
  if (messagesTab) messagesTab.classList.add("active")

  const container = document.getElementById("adminProductsList")
  if (!container) return

  // Show loading
  container.innerHTML = `
        <div class="messages-loading">
            <div class="spinner"></div>
        </div>
    `

  setTimeout(() => {
    displayAdminMessages()
  }, 500)
}

// Show admin products (update existing function)
function showAdminProducts() {
  if (!isAdminLoggedIn) return

  // Update active tab
  document.querySelectorAll(".admin-nav-btn").forEach((btn) => btn.classList.remove("active"))
  const productsTab = document.getElementById("productsTab")
  if (productsTab) productsTab.classList.add("active")

  displayAdminProducts()
}

// Display admin messages
function displayAdminMessages() {
  const container = document.getElementById("adminProductsList")
  if (!container) return

  let filteredMessages = adminMessages

  // Apply filters
  if (currentMessageFilter !== "all") {
    filteredMessages = adminMessages.filter((msg) => {
      switch (currentMessageFilter) {
        case "unread":
          return msg.status === "unread"
        case "replied":
          return msg.status === "replied"
        case "contact":
          return msg.type === "contact"
        case "quote":
          return msg.type === "quote"
        default:
          return true
      }
    })
  }

  if (filteredMessages.length === 0) {
    container.innerHTML = `
            <div class="admin-empty-messages">
                <i class="fas fa-inbox"></i>
                <h4 data-ar="لا توجد رسائل" data-en="No Messages">لا توجد رسائل</h4>
                <p data-ar="لم يتم استلام أي رسائل بعد" data-en="No messages received yet">لم يتم استلام أي رسائل بعد</p>
            </div>
        `
    return
  }

  container.innerHTML = `
        <div class="message-filters">
            <button class="message-filter-btn ${currentMessageFilter === "all" ? "active" : ""}" onclick="filterMessages('all')">
                <span data-ar="الكل" data-en="All">الكل</span> (${adminMessages.length})
            </button>
            <button class="message-filter-btn ${currentMessageFilter === "unread" ? "active" : ""}" onclick="filterMessages('unread')">
                <span data-ar="غير مقروءة" data-en="Unread">غير مقروءة</span> (${adminMessages.filter((m) => m.status === "unread").length})
            </button>
            <button class="message-filter-btn ${currentMessageFilter === "replied" ? "active" : ""}" onclick="filterMessages('replied')">
                <span data-ar="تم الرد" data-en="Replied">تم الرد</span> (${adminMessages.filter((m) => m.status === "replied").length})
            </button>
            <button class="message-filter-btn ${currentMessageFilter === "contact" ? "active" : ""}" onclick="filterMessages('contact')">
                <span data-ar="تواصل" data-en="Contact">تواصل</span> (${adminMessages.filter((m) => m.type === "contact").length})
            </button>
            <button class="message-filter-btn ${currentMessageFilter === "quote" ? "active" : ""}" onclick="filterMessages('quote')">
                <span data-ar="عروض أسعار" data-en="Quotes">عروض أسعار</span> (${adminMessages.filter((m) => m.type === "quote").length})
            </button>
        </div>
        <div class="admin-messages-list">
            ${filteredMessages.map((message) => createAdminMessageCard(message)).join("")}
        </div>
    `
}

// Create admin message card
function createAdminMessageCard(message) {
  const date = new Date(message.timestamp).toLocaleString(currentLanguage === "ar" ? "ar-SA" : "en-US")
  const typeText =
    message.type === "contact"
      ? currentLanguage === "ar"
        ? "تواصل"
        : "Contact"
      : currentLanguage === "ar"
        ? "عرض سعر"
        : "Quote"
  const statusText =
    message.status === "unread"
      ? currentLanguage === "ar"
        ? "غير مقروءة"
        : "Unread"
      : currentLanguage === "ar"
        ? "تم الرد"
        : "Replied"

  return `
        <div class="admin-message-card ${message.status}">
            <div class="message-header">
                <div class="d-flex justify-content-between align-items-center w-100">
                    <div>
                        <h6 class="mb-1">${message.name}</h6>
                        <small class="text-muted">${date}</small>
                    </div>
                    <div class="d-flex gap-2 align-items-center">
                        <span class="badge bg-info">${typeText}</span>
                        <span class="message-status ${message.status}">${statusText}</span>
                    </div>
                </div>
            </div>
            <div class="message-body">
                <div class="row mb-2">
                    <div class="col-md-6">
                        <strong data-ar="الهاتف:" data-en="Phone:">الهاتف:</strong> ${message.phone}
                    </div>
                    <div class="col-md-6">
                        <strong data-ar="الإيميل:" data-en="Email:">الإيميل:</strong> ${message.email}
                    </div>
                    ${
                      message.service
                        ? `
                        <div class="col-md-6">
                            <strong data-ar="الخدمة:" data-en="Service:">الخدمة:</strong> ${message.service}
                        </div>
                    `
                        : ""
                    }
                    ${
                      message.productName
                        ? `
                        <div class="col-md-6">
                            <strong data-ar="المنتج:" data-en="Product:">المنتج:</strong> ${message.productName}
                        </div>
                    `
                        : ""
                    }
                    ${
                      message.quantity
                        ? `
                        <div class="col-md-6">
                            <strong data-ar="الكمية:" data-en="Quantity:">الكمية:</strong> ${message.quantity}
                        </div>
                    `
                        : ""
                    }
                    ${
                      message.city
                        ? `
                        <div class="col-md-6">
                            <strong data-ar="المدينة:" data-en="City:">المدينة:</strong> ${message.city}
                        </div>
                    `
                        : ""
                    }
                </div>
                <div>
                    <strong data-ar="الرسالة:" data-en="Message:">الرسالة:</strong>
                    <p class="mt-1">${message.message}</p>
                </div>
                ${
                  message.reply
                    ? `
                    <div class="mt-3 p-3 bg-light rounded">
                        <strong class="text-success" data-ar="ردك:" data-en="Your Reply:">ردك:</strong>
                        <p class="mt-1 mb-1">${message.reply}</p>
                        <small class="text-muted">${new Date(message.replyTimestamp).toLocaleString(currentLanguage === "ar" ? "ar-SA" : "en-US")}</small>
                    </div>
                `
                    : ""
                }
            </div>
            <div class="message-footer">
                <div class="message-actions">
                    ${
                      message.status === "unread"
                        ? `
                        <button class="message-action-btn mark-read" onclick="markMessageAsRead('${message.id}')">
                            <i class="fas fa-check"></i>
                            <span data-ar="تم القراءة" data-en="Mark Read">تم القراءة</span>
                        </button>
                    `
                        : ""
                    }
                    <button class="message-action-btn reply" onclick="replyToMessage('${message.id}')">
                        <i class="fas fa-reply"></i>
                        <span data-ar="رد" data-en="Reply">رد</span>
                    </button>
                    <button class="message-action-btn delete" onclick="deleteMessage('${message.id}')">
                        <i class="fas fa-trash"></i>
                        <span data-ar="حذف" data-en="Delete">حذف</span>
                    </button>
                </div>
            </div>
        </div>
    `
}

// Filter messages
function filterMessages(filter) {
  currentMessageFilter = filter
  displayAdminMessages()
}

// Mark message as read
function markMessageAsRead(messageId) {
  const message = adminMessages.find((m) => m.id === messageId)
  if (message) {
    message.status = "read" // Mark as read
    saveMessages()
    updateMessageCounts()
    displayAdminMessages()
    showAdminMessage("تم تحديد الرسالة كمقروءة", "success")
  }
}

// Reply to message
function replyToMessage(messageId) {
  const message = adminMessages.find((m) => m.id === messageId)
  if (!message) return

  currentReplyingMessage = message

  // Fill reply modal with message data
  const fields = {
    replyMessageId: message.id,
    replyMessageName: message.name,
    replyMessagePhone: message.phone,
    replyMessageEmail: message.email,
    replyMessageType: message.type === "contact" ? "تواصل" : "عرض سعر",
    replyMessageContent: message.message,
    replyContent: message.reply || "",
  }

  Object.keys(fields).forEach((fieldId) => {
    const field = document.getElementById(fieldId)
    if (field) {
      if (field.tagName === "INPUT" || field.tagName === "TEXTAREA") {
        field.value = fields[fieldId]
      } else {
        field.textContent = fields[fieldId]
      }
    }
  })

  const modal = new bootstrap.Modal(document.getElementById("messageReplyModal"))
  modal.show()

  // Setup reply form
  setupMessageReplyForm()
}

// Setup message reply form
function setupMessageReplyForm() {
  const form = document.getElementById("messageReplyForm")
  if (!form) return

  form.onsubmit = function (e) {
    e.preventDefault()

    const messageId = document.getElementById("replyMessageId").value
    const replyContent = document.getElementById("replyContent").value

    // Show loading
    const submitBtn = this.querySelector('button[type="submit"]')
    const originalText = submitBtn.innerHTML
    submitBtn.innerHTML = `<span class="loading"></span> ${TRANSLATIONS[currentLanguage].sending}`
    submitBtn.disabled = true

    setTimeout(() => {
      // Update message with reply
      const message = adminMessages.find((m) => m.id === messageId)
      if (message) {
        message.reply = replyContent
        message.replyTimestamp = new Date().toISOString()
        message.status = "replied" // Mark as replied

        saveMessages()
        updateMessageCounts()
        displayAdminMessages()

        // Simulate sending email/SMS
        showAdminMessage(
          `${currentLanguage === "ar" ? "تم إرسال الرد إلى " : "Reply sent to "}${message.email || message.phone} بنجاح!`,
          "success",
        )
      }

      // Close modal
      bootstrap.Modal.getInstance(document.getElementById("messageReplyModal")).hide()

      // Reset button
      submitBtn.innerHTML = originalText
      submitBtn.disabled = false
    }, 1000)
  }
}

// Delete message
function deleteMessage(messageId) {
  if (
    confirm(
      currentLanguage === "ar" ? "هل أنت متأكد من حذف هذه الرسالة؟" : "Are you sure you want to delete this message?",
    )
  ) {
    const index = adminMessages.findIndex((m) => m.id === messageId)
    if (index !== -1) {
      adminMessages.splice(index, 1)
      saveMessages()
      updateMessageCounts()
      displayAdminMessages()
      showAdminMessage("تم حذف الرسالة بنجاح", "success")
    }
  }
}

// Update message counts
function updateMessageCounts() {
  const unreadCount = adminMessages.filter((m) => m.status === "unread").length

  // Update admin message count
  const messageCountEl = document.getElementById("messageCount")
  if (messageCountEl) {
    messageCountEl.textContent = unreadCount
    messageCountEl.style.display = unreadCount > 0 ? "inline" : "none"
  }
}

// Add CSS for animations and loading
const style = document.createElement("style")
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(${currentLanguage === "ar" ? "100%" : "-100%"});
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(${currentLanguage === "ar" ? "100%" : "-100%"});
      opacity: 0;
    }
  }
  
  .loading {
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 3px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    border-top-color: #fff;
    animation: spin 1s ease-in-out infinite;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .product-card {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
  }

  .product-card.animated {
    opacity: 1;
    transform: translateY(0);
  }

  .loading-spinner {
    width: 50px;
    height: 50px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid var(--primary-color);
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto;
  }

  .modal-loading {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 400px;
  }

  .fade-in {
    animation: fadeIn 0.5s ease-out;
  }

  .slide-up {
    animation: slideUp 0.6s ease-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`
document.head.appendChild(style)

// Global functions for HTML onclick events
window.changeSlide = changeSlide
window.currentSlide = currentSlide
window.changeTestimonial = changeTestimonial
window.resetFilters = resetFilters
window.contactForProduct = contactForProduct
window.viewProductDetails = viewProductDetails
window.changeGalleryImage = changeGalleryImage
window.selectGalleryImage = selectGalleryImage
window.toggleImageZoom = toggleImageZoom
window.openImageFullscreen = openImageFullscreen
window.requestQuote = requestQuote
window.contactWhatsApp = contactWhatsApp
window.shareProduct = shareProduct
window.showAdminLogin = showAdminLogin
window.showAdminDashboard = showAdminDashboard
window.showAdminMessages = showAdminMessages
window.showAdminProducts = showAdminProducts
window.showAddProductForm = showAddProductForm
window.editProduct = editProduct
window.deleteProduct = deleteProduct
window.confirmDeleteProduct = confirmDeleteProduct
window.logoutAdmin = logoutAdmin
window.searchAdminProducts = searchAdminProducts
window.filterMessages = filterMessages
window.markMessageAsRead = markMessageAsRead
window.replyToMessage = replyToMessage
window.deleteMessage = deleteMessage

// Initialize everything when DOM is loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeWebsite)
} else {
  initializeWebsite()
}
