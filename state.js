// State management for BioLink Pro

const DEFAULT_PROFILE = {
    title: "RM Timlo Solo",
    bio: "Authentic culinary experience from Solo. Traditional Timlo recipes served with modern sophistication and warmth.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjy4FpEp_tBmql-nkBDxYCy-VNoxejhxXHoISQcxSKSXgRBFKeRvYGrP2ODpJpPZ7XSoc6XgXZO4nBTPaIoRkCgUdy3IXBlHa47MVjSns5B9JdtIIWkTXrJY7gfj2hkWjQGsB_29T672q0wbtqbLTyZI1gNsDgUykx48r5CPXAfcmU1KFtB3QVzsWOyXRqMsibFUlO48Xb3fvuDYGripeT3EIngunRENKFEIKe-w3UjbUKwsdhwHFjSbeLZJ70g4w9NDl_-cxCvI8X",
    socials: {
        facebook: "#",
        mail: "mailto:info@timlosolo.com",
        phone: "tel:+62812345678"
    }
};

const DEFAULT_LINKS = [
    {
        id: "link-1",
        title: "Find Us on Google Maps",
        subtitle: "Surakarta, Central Java",
        url: "https://www.google.com/maps/place/RM+Timlo+Solo/@-7.5526297,110.6807179,12z/data=!4m6!3m5!1s0x2e7a16f4550f0087:0xd12da070eaa83dcb!8m2!3d-7.5645116!4d110.834624!16s%2Fg%2F1pzyjh_n9",
        icon: "location_on",
        featured: true,
        bgImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9zZg5j74TsQ2xKMws02qernHk1S76L2tl57SrhidznqgekYX0jCYMyw3ICYKhAlVcT57CdJJP-hYPMyLS1ZeZypIxn_CKWz8FYmMnnjqWkEEagHu5UKy7guVnhpoxKoK-rfgIjYQ2TCNkx3-paR8TB_FUXrMY3OPD7xJlxgvSw29kfcuIr4OVt2Bo3q52ecTDVuIJsj2xiUN9znV8ZFopBVWJGNfy_cAGckPAxHlolMlnyJK_klfj4dRw6cVW4QE6ngHhqKG0Tis2"
    },
    {
        id: "link-2",
        title: "Official Website",
        subtitle: "Explore our full menu",
        url: "#",
        icon: "language",
        featured: false
    },
    {
        id: "link-3",
        title: "WhatsApp Reservation",
        subtitle: "Chat with our team",
        url: "#",
        icon: "chat",
        featured: false
    },
    {
        id: "link-4",
        title: "Instagram",
        subtitle: "Latest food photography",
        url: "#",
        icon: "photo_camera",
        featured: false
    },
    {
        id: "link-5",
        title: "Digital Menu",
        subtitle: "Download PDF version",
        url: "#",
        icon: "menu_book",
        featured: false,
        isDownload: true
    }
];

// Initialize State
function initState() {
    if (!localStorage.getItem("biolink_profile")) {
        localStorage.setItem("biolink_profile", JSON.stringify(DEFAULT_PROFILE));
    }
    if (!localStorage.getItem("biolink_links")) {
        localStorage.setItem("biolink_links", JSON.stringify(DEFAULT_LINKS));
    }
}

// Get Profile Data
function getProfile() {
    initState();
    return JSON.parse(localStorage.getItem("biolink_profile"));
}

// Save Profile Data
function saveProfile(profile) {
    localStorage.setItem("biolink_profile", JSON.stringify(profile));
}

// Get Links Data
function getLinks() {
    initState();
    return JSON.parse(localStorage.getItem("biolink_links"));
}

// Save Links Data
function saveLinks(links) {
    localStorage.setItem("biolink_links", JSON.stringify(links));
}

// Auth Session Management
function loginUser(username, password) {
    // Basic mock authentication: any non-empty values or admin/admin
    if (username.trim() && password.trim()) {
        sessionStorage.setItem("biolink_logged_in", "true");
        sessionStorage.setItem("biolink_username", username);
        return true;
    }
    return false;
}

function logoutUser() {
    sessionStorage.removeItem("biolink_logged_in");
    sessionStorage.removeItem("biolink_username");
}

function isLoggedIn() {
    return sessionStorage.getItem("biolink_logged_in") === "true";
}

function checkAuthAndRedirect() {
    if (!isLoggedIn()) {
        window.location.href = "login.html";
    }
}

// Export functions to window object for global availability in scripts
window.BioLinkState = {
    getProfile,
    saveProfile,
    getLinks,
    saveLinks,
    loginUser,
    logoutUser,
    isLoggedIn,
    checkAuthAndRedirect,
    initState
};
