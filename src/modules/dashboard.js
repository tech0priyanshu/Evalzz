/**
 * Dashboard Module
 * Controls the interactive chart tabs in the hero section.
 */

/** Mock data displayed when the user switches between Sales / Churn / Views */
const TAB_DATA = {
    sales: { value: '$128,430', change: '+22.4%', positive: true },
    churn: { value: '3.2%', change: '-8.1%', positive: true },
    views: { value: '847,291', change: '+15.7%', positive: true },
};

/**
 * Bind click handlers to the dashboard tabs so the hero chart
 * updates its headline number and badge with a short crossfade.
 */
export function initDashboardTabs() {
    const tabs = document.querySelectorAll('.dashboard-tab');
    const value = document.querySelector('.chart-value');
    const badge = document.querySelector('.chart-change');
    if (!tabs.length || !value || !badge) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Swap active class
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const data = TAB_DATA[tab.dataset.tab];
            if (!data) return;

            // Crossfade the numbers
            value.style.opacity = '0';
            badge.style.opacity = '0';

            setTimeout(() => {
                value.textContent = data.value;
                badge.textContent = data.change;
                badge.className = `chart-change ${data.positive ? 'positive' : 'negative'}`;
                value.style.opacity = '1';
                badge.style.opacity = '1';
            }, 200);
        });
    });
}
