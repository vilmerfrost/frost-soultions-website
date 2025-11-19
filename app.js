document.addEventListener('DOMContentLoaded', () => {
    // Profit Slider Logic
    const slider = document.getElementById('profit-slider');
    const efficiencyValue = document.getElementById('efficiency-value');
    const revenueDisplay = document.getElementById('revenue-display');

    // Base revenue to calculate from
    const baseRevenue = 450000;

    slider.addEventListener('input', (e) => {
        const val = e.target.value;
        efficiencyValue.textContent = val;

        // Calculate simulated revenue based on efficiency slider
        // Just a fun visual effect: more efficiency = more revenue
        const multiplier = 1 + (val - 50) / 100;
        const newRevenue = Math.round(baseRevenue * multiplier);

        // Format as currency
        revenueDisplay.textContent = new Intl.NumberFormat('sv-SE', {
            style: 'currency',
            currency: 'SEK',
            maximumFractionDigits: 0
        }).format(newRevenue);

        // Add a glow pulse effect when changing
        revenueDisplay.style.textShadow = `0 0 ${10 + (val / 5)}px rgba(0, 255, 157, 0.5)`;
    });

    // Freeze Invoice Logic
    window.freezeInvoice = (btn) => {
        const row = btn.closest('tr');
        const statusBadge = row.querySelector('.status-badge');

        // Add a "freezing" animation class if we wanted, but for now direct transition

        // Update Status
        statusBadge.textContent = 'Frozen (Paid)';
        statusBadge.classList.remove('pending');
        statusBadge.classList.add('paid');

        // Update Row Style
        row.classList.remove('pending');
        row.classList.add('paid');

        // Disable Button
        btn.textContent = '❄️ Frozen';
        btn.disabled = true;

        // Optional: Add a cool sound effect or particle effect here in v2
    };

    // Scroll Reveal Logic (Landing Page)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
});
