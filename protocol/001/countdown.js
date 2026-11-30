
(() => {
    'use strict';

    // Activation: November 30, 2026 — 00:00 COT
    const activationTime = new Date(
        '2026-11-30T23:59:59-05:00'
    ).getTime();

    const elements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    };

    const heading = document.getElementById('heading');
    const message = document.getElementById('message');

    const countdown = document.querySelector('.countdown');
    const description = document.querySelector('.description');
    const deadline = document.querySelector('.deadline');
    const status = document.querySelector('.status');

    const activationPanel = document.getElementById(
        'activation-panel'
    );

    const pad = value => String(value).padStart(2, '0');

    let intervalId = null;
    let activated = false;

    // Activate Protocol I
    function activateProtocol() {

        if (activated) return;

        activated = true;

        if (intervalId !== null) {
            clearInterval(intervalId);
            intervalId = null;
        }

        heading.textContent = 'PROTOCOL I ACTIVE';

        description.textContent =
            'THE NEXT DIRECTIVE HAS BEEN RECEIVED.';

        message.textContent =
            'THE FIRST TRACE AWAITS.';

        status.replaceChildren();

        const dot = document.createElement('span');
        dot.className = 'status-dot';
        dot.setAttribute('aria-hidden', 'true');

        status.append(dot, 'SIGNAL ESTABLISHED');

        countdown.hidden = true;
        deadline.hidden = true;

        activationPanel.hidden = false;
    }

    // Update countdown
    function updateCountdown() {

        if (activated) return;

        const remaining = activationTime - Date.now();

        if (remaining <= 0) {
            activateProtocol();
            return;
        }

        const secondsTotal = Math.ceil(remaining / 1000);

        const days = Math.floor(secondsTotal / 86400);

        const hours = Math.floor(
            (secondsTotal % 86400) / 3600
        );

        const minutes = Math.floor(
            (secondsTotal % 3600) / 60
        );

        const seconds = secondsTotal % 60;

        elements.days.textContent = pad(days);
        elements.hours.textContent = pad(hours);
        elements.minutes.textContent = pad(minutes);
        elements.seconds.textContent = pad(seconds);
    }

    // Initialization
    updateCountdown();

    if (!activated) {
        intervalId = setInterval(updateCountdown, 1000);
    }

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            updateCountdown();
        }
    });

})();
