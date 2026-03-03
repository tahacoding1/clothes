// ================= MOBILE MENU & CART =================
const toggleBtn = document.getElementById("toggleBtn");
const mobileMenu = document.getElementById("mobileMenu");
const cartBtn = document.querySelectorAll(".add-to-cart");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");

// Toggle mobile menu
toggleBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
});

// Add-to-cart slide open
cartBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        cartPanel.classList.add("active");
    });
});

// Manual close button
closeCart.addEventListener("click", () => {
    cartPanel.classList.remove("active");
});

// Auto-close cart when resizing to large screen (>992px)
window.addEventListener("resize", () => {
    if(window.innerWidth > 992){
        mobileMenu.classList.remove("active");
        cartPanel.classList.remove("active"); // auto-close cart panel
    }
});

// ================= ADD TO CART PANEL =================
cartBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        cartPanel.classList.add("active");
    });
});

closeCart.addEventListener("click", () => {
    cartPanel.classList.remove("active");
});

// ================= CAROUSEL =================
const slides = document.querySelectorAll(".slide");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
let index = 0;

// Show specific slide
function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

// Next / Prev buttons
next.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showSlide(index);
});

prev.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
});

// Auto-slide every 5 seconds
setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
}, 5000);

// Show first slide on load
showSlide(index);

// ================= SALES BAR ANIMATION =================
const salesSection = document.querySelector('.sales-section');
const bars = document.querySelectorAll('.bar');
const products = document.querySelectorAll('.product');

const salesObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate bars smoothly
            bars.forEach(bar => {
                const targetPercent = bar.dataset.percent;
                const fill = bar.querySelector('.bar-fill');
                fill.style.width = targetPercent + '%'; // CSS transition handles animation
            });

            // Animate Sold / Available numbers
            products.forEach(product => {
                const soldTarget = parseInt(product.dataset.sold);
                const available = parseInt(product.dataset.available);
                const stockSpan = product.querySelector('.stock');

                let count = 0;
                const interval = setInterval(() => {
                    if (count <= soldTarget) {
                        stockSpan.innerText = `Sold: ${count} / Available: ${available}`;
                        count++;
                    } else {
                        clearInterval(interval);
                    }
                }, 10); // counting faster
            });

            salesObserver.unobserve(salesSection); // run once
        }
    });
}, { threshold: 0.3 });

salesObserver.observe(salesSection);

// ================= PRODUCTS HORIZONTAL SCROLL =================
const container = document.querySelector(".products-container");
if (container) {
    container.style.scrollSnapType = "x mandatory";
    document.querySelectorAll(".product-card").forEach(card => {
        card.style.scrollSnapAlign = "start";
    });
}

//FAQS
document.addEventListener("DOMContentLoaded", function() {
    const faqButtons = document.querySelectorAll(".faq-question");

    faqButtons.forEach(button => {
        button.addEventListener("click", () => {
            const answer = button.nextElementSibling;

            // Toggle active class for button
            button.classList.toggle("active");

            // Slide effect
            if(answer.style.maxHeight) {
                answer.style.maxHeight = null;
                answer.style.paddingTop = "0";
                answer.style.paddingBottom = "0";
            } else {
                answer.style.maxHeight = answer.scrollHeight + "px";
                answer.style.paddingTop = "15px";
                answer.style.paddingBottom = "15px";
            }
        });
    });
});

  // Mobile menu toggle
 
    toggleBtn.addEventListener("click",()=>{mobileMenu.classList.toggle("active");});

    // Cart panel toggle
 
    cartBtn.addEventListener("click",()=>{cartPanel.classList.toggle("active");});
    closeCart.addEventListener("click",()=>{cartPanel.classList.remove("active");});

  

  