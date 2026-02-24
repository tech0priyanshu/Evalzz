/**
 * Use-Cases Tabs Module
 * Switches between the four use-case panels (Cart Rescue, CLV Maximizer, etc.)
 */

export function initUseCaseTabs() {
    const tabs = document.querySelectorAll('.use-case-tab');
    const panels = document.querySelectorAll('.use-case-panel');
    if (!tabs.length || !panels.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const idx = tab.dataset.usecase;

            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            tab.classList.add('active');

            panels.forEach(panel => {
                if (panel.dataset.panel === idx) panel.classList.add('active');
            });
        });
    });
}
