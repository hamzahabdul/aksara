document.addEventListener('DOMContentLoaded', () => {
    
    // --- Dark Mode Toggle Logic ---
    const html = document.documentElement;
    const toggleButton = document.getElementById('darkToggle');

    // Cek preferensi user atau local storage saat memuat
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        html.className = currentTheme;
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // Jika tidak ada di Local Storage, ikuti preferensi sistem
        html.className = 'dark';
    } else {
        html.className = 'light';
    }

    // Listener untuk toggle
    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            if (html.className === 'dark') {
                html.className = 'light';
                localStorage.setItem('theme', 'light');
            } else {
                html.className = 'dark';
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // --- Animasi Fade-in (data-animate) ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });
    
    // --- Update Tahun di Footer Beranda ---
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // --- LOGIC KHUSUS UNTUK HALAMAN ORDER ---
    // Logika ini akan berjalan hanya jika elemen #order-form ada di halaman (yaitu di order.html)
    if (document.getElementById('order-form')) {
        const urlParams = new URLSearchParams(window.location.search);
        const packageParam = urlParams.get('package');
        const packageSelect = document.getElementById('paket');
        const packageInfo = document.getElementById('package-info');
        
        const packages = {
            'basic': 'Basic (Rp 300.000)',
            'standard': 'Standard (Rp 850.000)',
            'premium': 'Premium (Rp 2.500.000)'
        };

        if (packageParam && packages[packageParam]) {
            // Set nilai di dropdown
            packageSelect.value = packageParam;
            
            // Update teks konfirmasi
            packageInfo.innerHTML = `Silakan lengkapi formulir di bawah ini untuk memulai proyek Anda. Paket yang dipilih: **${packages[packageParam]}**.`;
        } else {
            packageInfo.innerHTML = `Silakan lengkapi formulir di bawah ini untuk memulai proyek Anda. Pilih paket Anda di bawah.`;
        }
        
        // Perbarui tahun di footer halaman order
        const yearOrderEl = document.getElementById('year-order');
        if (yearOrderEl) yearOrderEl.textContent = new Date().getFullYear();
    }
});