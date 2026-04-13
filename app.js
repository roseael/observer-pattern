import { render } from './render.js';

// Emitter
export const emitter = {
    events: {},
    on(event, fn) { 
        this.events[event] = this.events[event] || []; 
        this.events[event].push(fn); 
    },
    emit(event, data) { 
        if (this.events[event]) this.events[event].forEach(fn => fn(data)); 
    }
};

// Application State
const state = {
    formError: null
};

// DataService Layer
const DataService = {
    async createUser(payload) {
        try {
            const res = await fetch('/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
            
            const data = await res.json();
            alert(data.message);
        } catch (err) {
            console.error("API Error:", err);
        }
    }
};

// --- Subscriptions (The Observers) ---

// Listen for form errors (Downward flow)
emitter.on('users:formError', (msg) => {
    state.formError = msg;
    render(state); // Re-draw the DOM with the error message
});

// Listen for successful submit (Upward flow)
emitter.on('users:submit', (payload) => {
    state.formError = null; // Clear any previous errors
    render(state);
    DataService.createUser(payload); // Send to Go API
});

// Initial Render call to draw the form on page load
render(state);