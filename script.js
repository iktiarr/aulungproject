document.addEventListener('DOMContentLoaded', () => {
    const mainContainer = document.getElementById('main-content');
    const root = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const colorPickerInput = document.getElementById('color-picker-input');
    const colorDisplay = document.getElementById('color-display');
    const searchInput = document.getElementById('search-input');
    const filterContainer = document.getElementById('filter-container');
    const shareBtn = document.getElementById('share-btn');
    const toastContainer = document.getElementById('toast-container');

    // Initialize Profile Info
    document.getElementById('title-prefix').textContent = profileInfo.titlePrefix;
    document.getElementById('title-suffix').textContent = profileInfo.titleSuffix;
    document.getElementById('profile-desc').textContent = profileInfo.description;
    document.getElementById('profile-img').src = profileInfo.avatar;
    document.getElementById('profile-loc').innerHTML = `<i class="fa-solid fa-location-dot mr-1"></i> ${profileInfo.location}`;

    // Initialize Filter Buttons
    const categories = ['all', ...new Set(projectData.map(section => section.sectionTitle))];

    // Clear existing buttons except "all" (if any) or re-create all
    filterContainer.innerHTML = '';
    categories.forEach(cat => {
        const btn = document.createElement('button');
        const label = cat === 'all' ? 'Semua' : cat;
        btn.className = `filter-btn px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-md hover:opacity-90 ${cat === 'all' ? 'bg-[var(--accent)] text-white active' : 'bg-white dark:bg-zinc-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-zinc-700'}`;
        btn.textContent = label;
        btn.dataset.filter = cat;

        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('bg-[var(--accent)]', 'text-white', 'active');
                b.classList.add('bg-white', 'dark:bg-zinc-800', 'text-slate-600', 'dark:text-slate-300');
            });
            btn.classList.remove('bg-white', 'dark:bg-zinc-800', 'text-slate-600', 'dark:text-slate-300');
            btn.classList.add('bg-[var(--accent)]', 'text-white', 'active');

            filterAndRender();
        });

        filterContainer.appendChild(btn);
    });

    // Render Content Function
    function renderContent(data) {
        mainContainer.innerHTML = '';

        if (data.length === 0) {
            mainContainer.innerHTML = `
                <div class="text-center py-12 text-slate-400">
                    <i class="fa-regular fa-face-frown-open text-4xl mb-3"></i>
                    <p>Tidak ada hasil yang ditemukan.</p>
                </div>
            `;
            return;
        }

        data.forEach(section => {
            if (section.items.length === 0) return;

            const sectionHeader = document.createElement('h3');
            sectionHeader.className = "text-sm font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4 mt-2 px-2 flex items-center gap-2";
            sectionHeader.innerHTML = `<span class="w-2 h-2 rounded-full bg-[var(--accent)] inline-block"></span> ${section.sectionTitle}`;
            mainContainer.appendChild(sectionHeader);

            const gridContainer = document.createElement('div');
            gridContainer.className = "grid grid-cols-1 md:grid-cols-3 gap-4 mb-2";

            section.items.forEach(item => {
                const card = document.createElement('a');
                card.href = item.url;
                card.target = "_blank"; // Open in new tab
                card.rel = "noopener noreferrer";
                
                const spanClass = item.desktopSpan === 2 ? 'md:col-span-2' : 'md:col-span-1';

                let baseClasses = `
                    relative overflow-hidden group rounded-3xl p-5
                    transition-all duration-300 hover:scale-[1.01] hover:-translate-y-1
                    border border-white/40 dark:border-white/5 shadow-sm hover:shadow-xl
                    ${spanClass}
                `;

                if (item.type === 'big-card') {
                    card.className = `${baseClasses} flex flex-col justify-between min-h-[160px]`;
                    card.style.backgroundColor = item.color;
                    card.style.color = item.textColor;

                    card.innerHTML = `
                        <div class="flex justify-between items-start z-10">
                            <i class="${item.icon} text-4xl"></i>
                            <i class="fa-solid fa-arrow-up-right-from-square opacity-60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"></i>
                        </div>
                        <div class="z-10 mt-4">
                            <h4 class="text-2xl font-bold">${item.title}</h4>
                            <p class="text-sm opacity-90 mt-1">${item.desc || 'Klik untuk chat'}</p>
                        </div>
                        <i class="${item.icon} absolute -bottom-4 -right-4 text-9xl opacity-20 rotate-12 transition-transform group-hover:rotate-6 group-hover:scale-110"></i>
                    `;

                } else {
                    card.className = `${baseClasses} bg-white/60 dark:bg-zinc-800/60 backdrop-blur-md flex items-center gap-5`;

                    card.innerHTML = `
                        <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-inner shrink-0 transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-white bg-gray-100 text-gray-600 dark:bg-zinc-700 dark:text-gray-300">
                            <i class="${item.icon}"></i>
                        </div>
                        <div class="grow min-w-0">
                            <h4 class="font-bold text-lg text-gray-800 dark:text-white leading-tight truncate">${item.title}</h4>
                            ${item.desc ? `<p class="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">${item.desc}</p>` : ''}
                        </div>
                        <div class="text-gray-300 dark:text-zinc-600 group-hover:text-[var(--accent)] transition-colors">
                            <i class="fa-solid fa-chevron-right"></i>
                        </div>
                    `;
                }
                gridContainer.appendChild(card);
            });

            mainContainer.appendChild(gridContainer);
        });
    }

    // Filter Logic
    function filterAndRender() {
        const searchTerm = searchInput.value.toLowerCase();
        const activeCategory = document.querySelector('.filter-btn.active').dataset.filter;

        const filteredData = projectData.map(section => {
            // Check if section matches category
            if (activeCategory !== 'all' && section.sectionTitle !== activeCategory) {
                return null;
            }

            // Filter items by search term
            const filteredItems = section.items.filter(item => {
                const matchTitle = item.title.toLowerCase().includes(searchTerm);
                const matchDesc = (item.desc || '').toLowerCase().includes(searchTerm);
                return matchTitle || matchDesc;
            });

            if (filteredItems.length === 0) return null;

            return { ...section, items: filteredItems };
        }).filter(Boolean); // Remove null sections

        renderContent(filteredData);
    }

    // Event Listeners
    searchInput.addEventListener('input', filterAndRender);

    // Initial Render
    renderContent(projectData);

    // Color Picker
    colorPickerInput.addEventListener('input', (e) => {
        const selectedColor = e.target.value;
        root.style.setProperty('--accent', selectedColor);
        colorDisplay.style.backgroundColor = selectedColor;
    });

    // Theme Toggle
    themeToggleBtn.addEventListener('click', () => {
        root.classList.toggle('dark');
        const isDark = root.classList.contains('dark');
        themeToggleBtn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    });

    // Share Functionality
    shareBtn.addEventListener('click', async () => {
        const shareData = {
            title: document.title,
            text: profileInfo.description,
            url: window.location.href
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
                showToast('Berhasil membuka menu bagikan', 'success');
            } else {
                await navigator.clipboard.writeText(window.location.href);
                showToast('Link berhasil disalin!', 'success');
            }
        } catch (err) {
            console.error('Error sharing:', err);
            // showToast('Gagal membagikan', 'error');
            // Often cancelled by user, so maybe no error toast needed
        }
    });

    // Toast Function
    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg backdrop-blur-md border text-sm font-medium
            ${type === 'success' ? 'bg-green-100/90 text-green-800 border-green-200 dark:bg-green-900/90 dark:text-green-100 dark:border-green-800' : 'bg-white/90 text-slate-800 border-white/50 dark:bg-zinc-800/90 dark:text-slate-100 dark:border-zinc-700'}
        `;

        const icon = type === 'success' ? '<i class="fa-solid fa-check-circle"></i>' : '<i class="fa-solid fa-info-circle"></i>';

        toast.innerHTML = `
            ${icon}
            <span>${message}</span>
        `;

        toastContainer.appendChild(toast);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.add('hiding');
            toast.addEventListener('animationend', () => {
                toast.remove();
            });
        }, 3000);
    }
});
