import { emitter } from './app.js';

function validate(payload) {
    const today = new Date().toISOString().split('T')[0];
    if (!payload.eventDate) return 'Date is required';
    if (payload.eventDate <= today) return 'Event must be in the future';
    if (!payload.tickets || payload.tickets < 1 || payload.tickets > 5) return 'Tickets must be 1-5';
    if (!payload.terms) return 'You must accept the terms';
    return null;
}

function handleSubmit(e) {
    e.preventDefault(); // CRITICAL: Prevents page refresh
    
    const data = new FormData(e.target);
    const payload = {
        eventDate: data.get('eventDate'),
        tickets: data.get('tickets'),
        // FormData treats checkboxes differently; check if it exists
        terms: data.get('terms') !== null 
    };

    console.log("Form Captured Payload:", payload); // Debugging Log

    const err = validate(payload);
    if (err) {
        emitter.emit('users:formError', err);
        return;
    }

    emitter.emit('users:submit', payload);
}

function renderForm(state) {
    return `
        <div class="card">
            <form id="user-form">
                <h1>Register</h1>
                <input class="ui-input" type="date" name="eventDate" />
                <input class="ui-input" type="number" name="tickets" placeholder="Tickets" />
                
                <div class="checkbox-group">
                    <input type="checkbox" name="terms" id="terms">
                    <label for="terms">Accept Terms</label>
                </div>

                ${state.formError ? `<div class="field-error">⚠ ${state.formError}</div>` : ''}
                <button class="ui-btn" type="submit">Submit</button>
            </form>
        </div>`;
}

export function render(state) {
    const app = document.querySelector('#app');
    if (app) {
        app.innerHTML = renderForm(state);
    }
    const form = document.querySelector('#user-form');
    if (form) {
        form.addEventListener('submit', handleSubmit);
    }
}