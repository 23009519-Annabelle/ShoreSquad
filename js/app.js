/**
 * ShoreSquad - Main Application JavaScript
 * Features:
 * - Responsive mobile menu
 * - Crew management with local storage
 * - Weather data fetching
 * - Form validation
 * - Accessibility features
 */

// ============================================
// 1. MOBILE MENU FUNCTIONALITY
// ============================================

const hamburger = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

/**
 * Toggle mobile menu on hamburger click
 */
function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', hamburger.classList.contains('active'));
}

hamburger.addEventListener('click', toggleMenu);

/**
 * Close menu when a nav link is clicked
 */
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

// ============================================
// 2. CREW MANAGEMENT
// ============================================

const crewForm = document.getElementById('crewForm');
const crewNameInput = document.getElementById('crewName');
const crewEmailInput = document.getElementById('crewEmail');
const crewList = document.getElementById('crewList');

// Initialize crew from localStorage
let crews = JSON.parse(localStorage.getItem('shoresquad_crew')) || [];

/**
 * Add crew member
 */
function addCrewMember(event) {
    event.preventDefault();

    const name = crewNameInput.value.trim();
    const email = crewEmailInput.value.trim();

    // Validation
    if (!name || !email) {
        alert('Please fill in all fields');
        return;
    }

    if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Check for duplicates
    if (crews.some(crew => crew.email.toLowerCase() === email.toLowerCase())) {
        alert('This crew member is already added!');
        return;
    }

    // Create crew object
    const crewMember = {
        id: Date.now(),
        name,
        email,
        joinedDate: new Date().toLocaleDateString()
    };

    crews.push(crewMember);
    saveCrew();
    renderCrew();

    // Clear form
    crewForm.reset();
    crewNameInput.focus();
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Remove crew member
 */
function removeCrewMember(id) {
    crews = crews.filter(crew => crew.id !== id);
    saveCrew();
    renderCrew();
}

/**
 * Save crew to localStorage
 */
function saveCrew() {
    localStorage.setItem('shoresquad_crew', JSON.stringify(crews));
}

/**
 * Render crew list
 */
function renderCrew() {
    if (crews.length === 0) {
        crewList.innerHTML = '<p class="empty-state">Your crew is empty. Add members to get started!</p>';
        return;
    }

    crewList.innerHTML = crews.map(crew => `
        <div class="crew-item">
            <div class="crew-info">
                <h4>${escapeHtml(crew.name)}</h4>
                <p>${escapeHtml(crew.email)}</p>
                <p style="font-size: 0.8rem; color: #999;">Joined: ${crew.joinedDate}</p>
            </div>
            <button class="crew-delete" onclick="removeCrewMember(${crew.id})" aria-label="Remove ${crew.name} from crew">
                Remove
            </button>
        </div>
    `).join('');
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

crewForm.addEventListener('submit', addCrewMember);

// Initial render
renderCrew();

// ============================================
// 3. WEATHER WIDGET
// ============================================

const weatherWidget = document.getElementById('weather');

/**
 * Fetch 4-day weather forecast from NEA Singapore API (no CORS proxy needed - CORS enabled)
 */
async function fetchWeatherData() {
    try {
        const apiUrl = 'https://api.data.gov.sg/v1/environment/4-day-weather-forecast';

        const response = await fetch(apiUrl, {
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) throw new Error(`API Error: ${response.status}`);

        const data = await response.json();

        if (!data.items || !data.items[0] || !data.items[0].forecasts) {
            throw new Error('Invalid API response structure');
        }

        const forecasts = data.items[0].forecasts;
        const updateTimestamp = data.items[0].update_timestamp;
        renderFourDayForecast(forecasts, updateTimestamp);
    } catch (error) {
        console.error('Weather Error:', error);
        displayWeatherError();
    }
}

/**
 * Get emoji for weather description
 */
function getWeatherEmoji(description) {
    const desc = description.toLowerCase();

    const weatherMap = {
        'thundery': '⛈️',
        'heavy rain': '🌧️',
        'moderate rain': '🌧️',
        'light rain': '🌧️',
        'drizzle': '🌦️',
        'showers': '🌦️',
        'partly cloudy': '🌤️',
        'mostly cloudy': '☁️',
        'cloudy': '☁️',
        'overcast': '☁️',
        'clear': '☀️',
        'sunny': '☀️',
        'fair': '🌤️'
    };

    for (const [key, emoji] of Object.entries(weatherMap)) {
        if (desc.includes(key)) return emoji;
    }
    return '🌤️';
}

/**
 * Render 4-day forecast in the widget
 */
function renderFourDayForecast(forecasts, updateTimestamp) {
    const cards = forecasts.map((forecast, index) => {
        const date = new Date(forecast.date);
        const dayName = date.toLocaleDateString('en-SG', { weekday: 'short' });
        const dateStr = date.toLocaleDateString('en-SG', { month: 'short', day: 'numeric' });
        const emoji = getWeatherEmoji(forecast.forecast);
        const tempHigh = forecast.temperature.high;
        const tempLow = forecast.temperature.low;
        const humidity = forecast.relative_humidity.high;
        const windSpeed = forecast.wind.speed.high;
        const windDir = forecast.wind.direction;

        return `
            <article class="forecast-card">
                <div class="forecast-date">
                    <div class="day-name">${dayName}</div>
                    <div class="date">${dateStr}</div>
                </div>
                <div class="forecast-icon">${emoji}</div>
                <div class="forecast-details">
                    <p class="forecast-text">${forecast.forecast}</p>
                    <div class="forecast-metrics">
                        <span class="metric"><strong>🌡️</strong> ${tempLow}°C–${tempHigh}°C</span>
                        <span class="metric"><strong>💧</strong> ${humidity}% RH</span>
                        <span class="metric"><strong>💨</strong> ${windSpeed} km/h ${windDir}</span>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    const updateTime = new Date(updateTimestamp).toLocaleTimeString('en-SG', { 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: true 
    });

    weatherWidget.innerHTML = `
        <div class="forecast-grid">
            ${cards}
        </div>
        <div class="forecast-footer">
            <p>Updated at ${updateTime} | Courtesy of National Environment Agency</p>
        </div>
    `;

    // Update timestamp display
    const timeEl = document.getElementById('weatherTime');
    if (timeEl) {
        timeEl.textContent = `Last updated: ${updateTime}`;
    }
}

/**
 * Display error message when API fails
 */
function displayWeatherError() {
    weatherWidget.innerHTML = `
        <div class="weather-card" style="text-align: center; padding: 2rem;">
            <p style="color: #2C3E50; margin-bottom: 1rem;">Unable to load weather. Please try again later.<br>Check your internet connection</p>
            <button class="btn btn-primary" onclick="fetchWeatherData()" style="margin: 0 auto; display: inline-block;">Retry</button>
        </div>
    `;
}

// Fetch weather on page load
fetchWeatherData();

// Refresh weather every 30 minutes
setInterval(fetchWeatherData, 1800000);

// ============================================
// 4. CALL-TO-ACTION BUTTONS
// ============================================

const joinBtn = document.getElementById('joinBtn');
const startBtn = document.getElementById('startBtn');

if (joinBtn) {
    joinBtn.addEventListener('click', () => {
        // Scroll to about section (crew signup)
        const aboutSection = document.querySelector('.about-section');
        if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
            crewNameInput.focus();
        }
    });
}

if (startBtn) {
    startBtn.addEventListener('click', () => {
        // Scroll to impact-stats section
        const statsSection = document.querySelector('.impact-stats');
        if (statsSection) {
            statsSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// ============================================
// 5. KEYBOARD NAVIGATION & ACCESSIBILITY
// ============================================

/**
 * Close mobile menu on Escape key
 */
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    }
});

// ============================================
// 6. PAGE LOAD & INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('ShoreSquad app initialized successfully');
});
