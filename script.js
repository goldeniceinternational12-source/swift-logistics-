
// ========================================
// 1. MOBILE NAVIGATION MENU
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const menuIsOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", menuIsOpen);
    menuToggle.setAttribute(
        "aria-label",
        menuIsOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close the mobile menu after clicking a navigation link

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});


// ========================================
// 2. STICKY NAVIGATION SCROLL EFFECT
// ========================================

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {
    if (window.scrollY > 30) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


// ========================================
// 3. SCROLL REVEAL ANIMATIONS
// ========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    // Fallback for older browsers
    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });
}


// ========================================
// 4. SAMPLE SHIPMENT TRACKING
// ========================================

// These are demonstration records, not live shipment data.

const shipmentData = {
    SWIFT1001: {
        status: "In Transit",
        location: "Lagos Distribution Centre",
        destination: "Port Harcourt",
        progress: 65,
        update: "Your package is moving towards its destination."
    },

    SWIFT1002: {
        status: "Delivered",
        location: "Abuja",
        destination: "Abuja",
        progress: 100,
        update: "Your package has been delivered successfully."
    },

    SWIFT1003: {
        status: "Processing",
        location: "Port Harcourt Dispatch Centre",
        destination: "Owerri",
        progress: 25,
        update: "Your shipment has been received and is being prepared."
    }
};

const trackingForm = document.getElementById("trackingForm");
const trackingNumberInput = document.getElementById("trackingNumber");
const trackingResult = document.getElementById("trackingResult");

trackingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const trackingNumber = trackingNumberInput.value.trim().toUpperCase();

    const shipment = shipmentData[trackingNumber];

    if (!shipment) {
        trackingResult.innerHTML = `
            <div class="result-card">
                <strong>Tracking number not found</strong>
                <p>Please check the number and try again.</p>
            </div>
        `;
        return;
    }

    trackingResult.innerHTML = `
        <div class="result-card">
            <div class="result-top">
                <strong>${trackingNumber}</strong>
                <span class="status-pill">${shipment.status}</span>
            </div>

            <p><strong>Current location:</strong> ${shipment.location}</p>
            <p><strong>Destination:</strong> ${shipment.destination}</p>

            <div class="progress-track">
                <div class="progress-fill"
                    style="width: ${shipment.progress}%">
                </div>
            </div>

            <p><strong>Progress:</strong> ${shipment.progress}%</p>
            <p>${shipment.update}</p>
        </div>
    `;
});


// ========================================
// 5. CONTACT ENQUIRY FORM
// ========================================

const contactForm = document.getElementById("contactForm");
const contactMessageStatus =
    document.getElementById("contactMessageStatus");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const enquiry = {
        name: document.getElementById("contactName").value.trim(),
        phone: document.getElementById("contactPhone").value.trim(),
        email: document.getElementById("contactEmail").value.trim(),
        type: document.getElementById("enquiryType").value,
        message: document.getElementById("contactMessage").value.trim(),
        date: new Date().toISOString()
    };

    if (
        !enquiry.name ||
        !enquiry.phone ||
        !enquiry.email ||
        !enquiry.type ||
        !enquiry.message
    ) {
        contactMessageStatus.textContent =
            "Please complete all required fields.";
        contactMessageStatus.style.color = "#d43b3b";
        return;
    }

    try {
        const enquiries = JSON.parse(
            localStorage.getItem("swiftTrackEnquiries") || "[]"
        );

        enquiries.push(enquiry);

        localStorage.setItem(
            "swiftTrackEnquiries",
            JSON.stringify(enquiries)
        );

        contactMessageStatus.textContent =
            "Your enquiry has been saved successfully!";
        contactMessageStatus.style.color = "#19834a";

        contactForm.reset();

    } catch (error) {
        contactMessageStatus.textContent =
            "Unable to save your enquiry. Please try again.";
        contactMessageStatus.style.color = "#d43b3b";
    }
});


// ========================================
// 6. AUTOMATIC FOOTER YEAR
// ========================================

document.getElementById("year").textContent =
    new Date().getFullYear();
