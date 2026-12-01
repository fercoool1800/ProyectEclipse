
(() => {
    'use strict';

    // ==========================================
    // 01. CONFIGURATION
    // ==========================================

    const $ = id => document.getElementById(id);
    const data = window.K17;
    const key = 'eclipse-k17-draft-v1';

    let isSubmitting = false;

    let draft = {
        notes: '',
        answers: ['', '', '', '']
    };


    // ==========================================
    // 02. LOCAL STORAGE
    // ==========================================

    try {
        const saved = JSON.parse(localStorage.getItem(key));

        if (
            saved &&
            typeof saved.notes === 'string' &&
            Array.isArray(saved.answers) &&
            saved.answers.length === 4 &&
            saved.answers.every(x => typeof x === 'string')
        ) {
            draft = saved;
        }

    } catch (error) {
        $('storage').textContent =
            'Local storage unavailable or unreadable.';
    }

    function save() {
        try {
            localStorage.setItem(key, JSON.stringify(draft));

            $('storage').textContent =
                'Draft saved on this device.';

        } catch (error) {
            $('storage').textContent =
                'Local save unavailable. Export before leaving.';
        }
    }


    // ==========================================
    // 03. DOM UTILITIES
    // ==========================================

    function add(parent, tag, text) {
        const element = document.createElement(tag);

        element.textContent = text;
        parent.append(element);

        return element;
    }


    // ==========================================
    // 04. EVIDENCE RENDERING
    // ==========================================

    function render(parent, id) {
        parent.replaceChildren();

        // Mission brief
        if (id === 'brief') {
            add(parent, 'h2', 'MISSION BRIEF');
            add(parent, 'p', data.brief);

            add(parent, 'h3', 'TEST CONDITIONS');

            add(
                parent,
                'p',
                data.conditions
                    .replace(
                        'for this pilot',
                        'for this investigation'
                    )
                    .replace(
                        'until the pilot ends',
                        'while the investigation is active'
                    )
            );

            return;
        }

        // Evidence files
        const file = data.files[id];

        add(parent, 'p', 'FILE ' + id);
        add(parent, 'h2', file.title);

        if (file.meta) {
            add(parent, 'p', file.meta);
        }

        for (const block of file.blocks) {

            if (block.heading) {
                add(parent, 'h3', block.heading);
            }

            if (block.text) {
                add(parent, 'p', block.text);
            }

            if (block.rows) {
                const table = document.createElement('table');
                const body = document.createElement('tbody');

                for (const [label, value] of block.rows) {
                    const tr = document.createElement('tr');

                    add(tr, 'th', label).scope = 'row';
                    add(tr, 'td', value);

                    body.append(tr);
                }

                table.append(body);
                parent.append(table);
            }
        }

        add(parent, 'p', 'END OF FILE ' + id);
    }


    // ==========================================
    // 05. NAVIGATION
    // ==========================================

    function view(id) {

        for (const button of $('nav').querySelectorAll('button')) {
            button.setAttribute(
                'aria-current',
                String(button.dataset.view === id)
            );
        }

        $('workspace').hidden = ['notes', 'response'].includes(id);
        $('notes').hidden = id !== 'notes';
        $('response').hidden = id !== 'response';
        $('comparison').hidden = !data.files[id];

        if (!$('workspace').hidden) {

            render($('primary'), id);

            if (data.files[id]) {
                render($('secondary'), $('compare').value);
            }
        }
    }

    $('nav').addEventListener('click', event => {
        const button = event.target.closest('button[data-view]');

        if (button) {
            view(button.dataset.view);
        }
    });

    $('compare').addEventListener('change', () => {
        render($('secondary'), $('compare').value);
    });


    // ==========================================
    // 06. PERSONAL NOTES
    // ==========================================

    $('notepad').value = draft.notes;

    $('notepad').addEventListener('input', event => {
        draft.notes = event.target.value;
        save();
    });


    // ==========================================
    // 07. CANDIDATE IDENTIFICATION
    // ==========================================

    const form = $('answers');

    add(form, 'h3', 'CANDIDATE IDENTIFICATION');

    // Candidate name
    const nameLabel = add(form, 'label', 'Full name');
    nameLabel.htmlFor = 'candidate-name';

    const nameField = add(form, 'input', '');

    nameField.id = 'candidate-name';
    nameField.type = 'text';
    nameField.required = true;
    nameField.maxLength = 120;
    nameField.autocomplete = 'name';

    // Candidate email
    const emailLabel = add(form, 'label', 'Email address');
    emailLabel.htmlFor = 'candidate-email';

    const emailField = add(form, 'input', '');

    emailField.id = 'candidate-email';
    emailField.type = 'email';
    emailField.required = true;
    emailField.maxLength = 254;
    emailField.autocomplete = 'email';


    // ==========================================
    // 08. INVESTIGATION QUESTIONS
    // ==========================================

    add(form, 'h3', 'INVESTIGATION REPORT');

    data.questions.forEach((question, index) => {

        const label = add(
            form,
            'label',
            String(index + 1).padStart(2, '0') +
            ' / ' + question
        );

        label.htmlFor = 'answer-' + index;

        const field = add(form, 'textarea', '');

        field.id = label.htmlFor;
        field.rows = 5;
        field.required = true;
        field.maxLength = 10000;
        field.value = draft.answers[index];

        field.addEventListener('input', () => {
            draft.answers[index] = field.value;
            save();
        });
    });


    // ==========================================
    // 09. DATA PROCESSING NOTICE
    // ==========================================

    const privacyNotice = add(
        form,
        'p',
        'Your name, email and answers will be transmitted ' +
        'to Eclipse for candidate evaluation and related ' +
        'communications. Personal notes are not transmitted.'
    );

    privacyNotice.className = 'muted';

    const consentLabel = add(form, 'label', '');
    consentLabel.htmlFor = 'candidate-consent';

    const consentField = document.createElement('input');

    consentField.id = 'candidate-consent';
    consentField.type = 'checkbox';
    consentField.required = true;

    consentLabel.append(
        consentField,
        document.createTextNode(
            ' I authorize the processing of my submitted ' +
            'information for these purposes.'
        )
    );


    // ==========================================
    // 10. SUBMISSION CONTROLS
    // ==========================================

    const submitButton = add(
        form,
        'button',
        'TRANSMIT CONCLUSION'
    );

    submitButton.type = 'submit';

    const exportButton = add(
        form,
        'button',
        'EXPORT LOCAL COPY'
    );

    exportButton.type = 'button';

    const submissionStatus = add(form, 'p', '');

    submissionStatus.id = 'submission-status';
    submissionStatus.setAttribute('role', 'status');
    submissionStatus.className = 'muted';


    // ==========================================
    // 11. LOCAL RESPONSE EXPORT
    // ==========================================

    function exportResponse() {

        if (draft.answers.some(answer => !answer.trim())) {
            submissionStatus.textContent =
                'Please answer all four questions.';

            return;
        }

        const payload = {
            case: 'K-17',
            version: '0.2',
            exportedAt: new Date().toISOString(),

            answers: data.questions.map((question, index) => ({
                question,
                response: draft.answers[index]
            }))
        };

        const blob = new Blob(
            [JSON.stringify(payload, null, 2)],
            { type: 'application/json' }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = 'K17-response.json';

        document.body.append(link);

        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

        submissionStatus.textContent =
            'Local export requested. Check your downloads.';
    }

    exportButton.addEventListener('click', exportResponse);


    // ==========================================
    // 12. REMOTE SUBMISSION
    // ==========================================

    form.addEventListener('submit', async event => {

        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        const name = nameField.value.trim();
        const email = emailField.value.trim();

        const answers = draft.answers.map(
            answer => answer.trim()
        );

        // Validate candidate identification
        if (!name || !emailField.checkValidity() || !email) {
            submissionStatus.textContent =
                'Valid candidate identification is required.';

            return;
        }

        // Validate answers
        if (answers.some(answer =>
            !answer || answer.length > 10000
        )) {
            submissionStatus.textContent =
                'Please provide four valid answers.';

            return;
        }

        // Validate consent
        if (!consentField.checked) {
            submissionStatus.textContent =
                'Data processing authorization is required.';

            return;
        }

        // Verify communication module
        if (
            typeof window.EclipseAPI?.submitInvestigation
            !== 'function'
        ) {
            submissionStatus.textContent =
                'Communication module unavailable.';

            return;
        }

        // Prepare transmission
        // Confirm definitive submission
        const confirmed = window.confirm(
        'FINAL TRANSMISSION\n\n' +
        'Your conclusion cannot be modified after submission.\n\n' +
        'Verify your answers before proceeding.\n\n' +
        'Do you wish to continue?'
        );

        if (!confirmed) {
        return;
        }
        const payload = {
            name,
            email,
            answers
        };

        isSubmitting = true;
        submitButton.disabled = true;
        submitButton.textContent = 'TRANSMITTING...';

        const fields = form.querySelectorAll('input, textarea');

        fields.forEach(field => {
            field.disabled = true;
        });

        submissionStatus.textContent =
            'ESTABLISHING SECURE CONNECTION...';

        try {

            const result =
                await window.EclipseAPI.submitInvestigation(payload);

            if (result !== true) {
                throw new Error('Unexpected API response.');
            }

            // Successful transmission
            submissionStatus.textContent =
                'TRANSMISSION CONFIRMED. ' +
                'Your conclusion has been received ' +
                'and is pending evaluation.';

            submitButton.textContent = 'TRANSMISSION COMPLETE';

            save();

        
    } catch (error) {

    console.error('Eclipse transmission error:', error);

    // Handle duplicate submissions
    if (error.message === 'DUPLICATE_SUBMISSION') {

        submissionStatus.textContent =
            'TRANSMISSION REJECTED. ' +
            'This email already has a registered ' +
            'conclusion for this protocol.';

    } else {

        submissionStatus.textContent =
            'TRANSMISSION NOT CONFIRMED. ' +
            'Your draft has been preserved. ' +
            'You may retry or export a local copy.';
    }

    // Restore form controls
    submitButton.disabled = false;
    submitButton.textContent = 'RETRY TRANSMISSION';

    fields.forEach(field => {
        field.disabled = false;
    });

    save();

} finally {
    isSubmitting = false;
}

    });


    // ==========================================
    // 13. INITIALIZATION
    // ==========================================

    view('brief');

})();
