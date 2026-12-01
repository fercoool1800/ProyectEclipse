
(() => {
    'use strict';

    const SUPABASE_URL = 'https://xexjklkibbjwbnbpwcay.supabase.co';
    const SUPABASE_KEY = 'sb_publishable_XPq7kkw3LXDLbKO90HXqow_Pqz-IT08';

    async function submitInvestigation(payload) {

        const response = await fetch(
            `${SUPABASE_URL}/rest/v1/submissions`,
            {
                method: 'POST',

                headers: {
                    'apikey': SUPABASE_KEY,
                    'Content-Type': 'application/json',
                    'Prefer': 'return=minimal'
                },

                body: JSON.stringify({
                    candidate_name: payload.name.trim(),
                    candidate_email: payload.email.trim(),
                    answer_1: payload.answers[0].trim(),
                    answer_2: payload.answers[1].trim(),
                    answer_3: payload.answers[2].trim(),
                    answer_4: payload.answers[3].trim()
                })
            }
        );

        if (!response.ok) {
            const error = await response.json().catch(() => ({}));

            console.error('Supabase error:', error);

        if (error.code === '23505') {
            throw new Error('DUPLICATE_SUBMISSION');
        }

        throw new Error(
            `Submission failed: HTTP ${response.status}`
            );
        }

        return true;
    }

    window.EclipseAPI = Object.freeze({
        submitInvestigation
    });

})();
