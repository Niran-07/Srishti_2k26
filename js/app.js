/**
 * SRiSHTi 2K25 — Shared Application Module
 * Replaces all PHP backend logic with localStorage-based simulation.
 * 
 * Provides:
 *  - SrishtiAuth: login/logout/session simulation
 *  - SrishtiReg: event/workshop/paper/flagship registration
 *  - SrishtiNav: dynamic nav button management
 */

const SrishtiApp = (() => {
    'use strict';

    // ===================== CONSTANTS =====================
    const STORAGE_KEYS = {
        USER: 'srishti_user',
        EVENTS: 'srishti_events',
        WORKSHOPS: 'srishti_workshops',
        PAPERS: 'srishti_papers',
        FLAGSHIP: 'srishti_flagship',
        GENFEE: 'srishti_genfee'
    };

    // Demo credentials
    const DEMO_CREDENTIALS = {
        email: 'demo@srishti.com',
        password: 'Demo@1234'
    };

    // Demo user profile data
    const DEMO_USER = {
        id: 42,
        name: 'Demo User',
        email: 'demo@srishti.com',
        mobile: '9876543210',
        depart: 'ECE',
        cgname: 'PSG College of Technology',
        gender: 'MALE',
        accomodation: 'No',
        genfee: 'paid',
        srishtiId: 'SRiSHTi2542'
    };

    // ===================== AUTH MODULE =====================
    const Auth = {
        /**
         * Attempt login with email and password.
         * Accepts the demo credentials or any user registered via signup.
         * Returns: { success: boolean, message: string }
         */
        login(email, password) {
            if (!email || !password) {
                return { success: false, message: 'Please fill in all fields.' };
            }

            // Check demo credentials
            if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
                localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(DEMO_USER));
                localStorage.setItem(STORAGE_KEYS.GENFEE, 'paid');
                return { success: true, message: 'Login successful! Redirecting...' };
            }

            // Check registered users in localStorage
            const registeredUsers = JSON.parse(localStorage.getItem('srishti_registered_users') || '[]');
            const user = registeredUsers.find(u => u.email === email);

            if (!user) {
                return { success: false, message: 'Email not found.' };
            }

            if (user.password !== password) {
                return { success: false, message: 'Invalid password.' };
            }

            // Login successful
            const userData = {
                id: user.id || Math.floor(Math.random() * 1000) + 10,
                name: user.name,
                email: user.email,
                mobile: user.mobile,
                depart: user.depart,
                cgname: user.cgname,
                gender: user.gender || 'N/A',
                accomodation: user.accomodation || 'No',
                genfee: 'unpaid',
                srishtiId: 'SRiSHTi25' + (user.id || Math.floor(Math.random() * 1000) + 10)
            };

            localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
            localStorage.setItem(STORAGE_KEYS.GENFEE, 'unpaid');
            return { success: true, message: 'Login successful! Redirecting...' };
        },

        /**
         * Log out the current user. Clears all localStorage data.
         */
        logout() {
            Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
            localStorage.removeItem('srishti_registered_users');
            window.location.href = 'login.html';
        },

        /**
         * Check if a user is currently logged in.
         */
        isLoggedIn() {
            return localStorage.getItem(STORAGE_KEYS.USER) !== null;
        },

        /**
         * Get the current logged-in user's data.
         */
        getUser() {
            const data = localStorage.getItem(STORAGE_KEYS.USER);
            return data ? JSON.parse(data) : null;
        },

        /**
         * Check if general fee is paid.
         */
        isGenFeePaid() {
            return localStorage.getItem(STORAGE_KEYS.GENFEE) === 'paid';
        },

        /**
         * Simulate general fee payment.
         */
        payGeneralFee() {
            localStorage.setItem(STORAGE_KEYS.GENFEE, 'paid');
            const user = this.getUser();
            if (user) {
                user.genfee = 'paid';
                localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
            }
        }
    };

    // ===================== REGISTRATION MODULE =====================
    const Reg = {
        /**
         * Register a new user (signup).
         * Saves to localStorage registered users list.
         */
        signup(formData) {
            const { name, email, password, confirmPassword, phone, depart, cgname, gender, accomodation } = formData;

            // Validation
            if (!name || !email || !password || !confirmPassword || !phone || !depart || !cgname || !gender) {
                return { success: false, message: 'Please fill in all required fields.' };
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                return { success: false, message: 'Please enter a valid email address.' };
            }
            if (!/^\d{10}$/.test(phone)) {
                return { success: false, message: 'Mobile number must be exactly 10 digits.' };
            }
            if (password !== confirmPassword) {
                return { success: false, message: 'Passwords do not match.' };
            }
            if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/['^£$%&*()}{@#~?><>,|=_+¬-]/.test(password)) {
                return { success: false, message: 'Password must be 8+ characters and include uppercase, lowercase, a number, and a special character.' };
            }
            if (cgname.length <= 4) {
                return { success: false, message: 'Please enter your full college name.' };
            }

            // Check for duplicate email
            const registeredUsers = JSON.parse(localStorage.getItem('srishti_registered_users') || '[]');
            if (registeredUsers.some(u => u.email === email)) {
                return { success: false, message: 'Email already in system! Try to Login' };
            }

            // Save user
            const newUser = {
                id: registeredUsers.length + 100,
                name, email, password, mobile: phone, depart, cgname, gender,
                accomodation: accomodation || 'No'
            };
            registeredUsers.push(newUser);
            localStorage.setItem('srishti_registered_users', JSON.stringify(registeredUsers));

            return { success: true, message: 'Registered Successfully' };
        },

        /**
         * Register for an event.
         */
        registerEvent(eventName) {
            if (!Auth.isLoggedIn()) {
                return { success: false, code: 'not_logged_in', message: 'Login before registering for an Event' };
            }
            if (!Auth.isGenFeePaid()) {
                return { success: false, code: 'genfee', message: 'You need to pay the General fee first!' };
            }

            const events = JSON.parse(localStorage.getItem(STORAGE_KEYS.EVENTS) || '[]');
            if (events.includes(eventName)) {
                return { success: false, code: 'already', message: 'Already Registered' };
            }

            events.push(eventName);
            localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
            return { success: true, message: `You have successfully registered for ${eventName}` };
        },

        /**
         * Register for a workshop.
         */
        registerWorkshop(workshopName) {
            if (!Auth.isLoggedIn()) {
                return { success: false, code: 'not_logged_in', message: 'Login before registering for a Workshop' };
            }

            const workshops = JSON.parse(localStorage.getItem(STORAGE_KEYS.WORKSHOPS) || '[]');
            if (workshops.some(w => w.name === workshopName && w.fees === 'paid')) {
                return { success: false, code: 'already', message: 'Already Registered & Paid' };
            }

            // Add if not exists, otherwise update
            const existingIndex = workshops.findIndex(w => w.name === workshopName);
            if (existingIndex === -1) {
                workshops.push({ name: workshopName, fees: '' });
            }
            localStorage.setItem(STORAGE_KEYS.WORKSHOPS, JSON.stringify(workshops));
            return { success: true, code: 'registered', message: `Registered for ${workshopName}. Proceed to payment.` };
        },

        /**
         * Simulate workshop fee payment.
         */
        payWorkshopFee(workshopName) {
            const workshops = JSON.parse(localStorage.getItem(STORAGE_KEYS.WORKSHOPS) || '[]');
            const idx = workshops.findIndex(w => w.name === workshopName);
            if (idx !== -1) {
                workshops[idx].fees = 'paid';
                localStorage.setItem(STORAGE_KEYS.WORKSHOPS, JSON.stringify(workshops));
            }
            return { success: true, message: `Payment for ${workshopName} successful!` };
        },

        /**
         * Register for a paper presentation.
         */
        registerPaper(paperName) {
            if (!Auth.isLoggedIn()) {
                return { success: false, code: 'not_logged_in', message: 'Login before registering' };
            }
            if (!Auth.isGenFeePaid()) {
                return { success: false, code: 'genfee', message: 'You need to pay the General fee first!' };
            }

            const papers = JSON.parse(localStorage.getItem(STORAGE_KEYS.PAPERS) || '[]');
            if (papers.includes(paperName)) {
                return { success: false, code: 'already', message: 'Already Registered' };
            }

            papers.push(paperName);
            localStorage.setItem(STORAGE_KEYS.PAPERS, JSON.stringify(papers));
            return { success: true, message: `You have registered for ${paperName}` };
        },

        /**
         * Register for a flagship event.
         */
        registerFlagship(flagshipName) {
            if (!Auth.isLoggedIn()) {
                return { success: false, code: 'not_logged_in', message: 'Login before registering' };
            }
            if (!Auth.isGenFeePaid()) {
                return { success: false, code: 'genfee', message: 'You need to pay the General fee first!' };
            }

            const flagship = JSON.parse(localStorage.getItem(STORAGE_KEYS.FLAGSHIP) || '[]');
            if (flagship.includes(flagshipName)) {
                return { success: false, code: 'already', message: 'Already Registered' };
            }

            flagship.push(flagshipName);
            localStorage.setItem(STORAGE_KEYS.FLAGSHIP, JSON.stringify(flagship));
            return { success: true, message: `You have registered for ${flagshipName}` };
        },

        /**
         * Get all registrations for the profile page.
         */
        getRegistrations() {
            return {
                events: JSON.parse(localStorage.getItem(STORAGE_KEYS.EVENTS) || '[]'),
                workshops: JSON.parse(localStorage.getItem(STORAGE_KEYS.WORKSHOPS) || '[]'),
                papers: JSON.parse(localStorage.getItem(STORAGE_KEYS.PAPERS) || '[]'),
                flagship: JSON.parse(localStorage.getItem(STORAGE_KEYS.FLAGSHIP) || '[]')
            };
        }
    };

    // ===================== NAV MODULE =====================
    const Nav = {
        /**
         * Update navigation buttons based on login state.
         * Call this on every page that has the nav header.
         */
        updateNavButtons() {
            if (Auth.isLoggedIn()) {
                // Update all CTA buttons to show "My Profile"
                document.querySelectorAll('.cta-btn').forEach(btn => {
                    btn.textContent = 'My Profile';
                    btn.href = 'profile.html';
                });
            } else {
                document.querySelectorAll('.cta-btn').forEach(btn => {
                    btn.textContent = 'Register Now';
                    btn.href = 'signup.html';
                });
            }
        },

        /**
         * Update the user.php equivalent nav link (events/workshop pages).
         * Shows user name or "Register" link.
         */
        updateUserNavLink() {
            const userNavLinks = document.querySelectorAll('.nav-link.active[href*="profile"], .nav-link[href*="login"]');
            const user = Auth.getUser();

            // Find the user nav element (from user.php equivalent)
            const userNavContainer = document.querySelector('[data-user-nav]');
            if (userNavContainer) {
                if (user) {
                    userNavContainer.innerHTML = `<a class="nav-link active" href="./profile.html"><span>${user.name}</span></a>`;
                } else {
                    userNavContainer.innerHTML = `<a href="./login.html" class="nav-link"><span>Register</span></a>`;
                }
            }
        }
    };

    // ===================== PUBLIC API =====================
    return {
        Auth,
        Reg,
        Nav,
        DEMO_CREDENTIALS
    };
})();

// Make it globally accessible
window.SrishtiApp = SrishtiApp;
