document.addEventListener('DOMContentLoaded', () => {
    const mainContainer = document.getElementById('main-content');
    const root = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const colorPickerInput = document.getElementById('color-picker-input');
    const colorDisplay = document.getElementById('color-display');

    document.getElementById('title-prefix').textContent = profileInfo.titlePrefix;
    document.getElementById('title-suffix').textContent = profileInfo.titleSuffix;
    document.getElementById('profile-desc').textContent = profileInfo.description;
    document.getElementById('profile-img').src = profileInfo.avatar;
    document.getElementById('profile-loc').innerHTML = `<i class="fa-solid fa-location-dot mr-1"></i> ${profileInfo.location}`;

    projectData.forEach(section => {
        const sectionHeader = document.createElement('h3');
        sectionHeader.className = "text-sm font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4 mt-8 px-2 flex items-center gap-2";
        sectionHeader.innerHTML = `<span class="w-2 h-2 rounded-full bg-[var(--accent)] inline-block"></span> ${section.sectionTitle}`;
        mainContainer.appendChild(sectionHeader);

        const gridContainer = document.createElement('div');
        gridContainer.className = "grid grid-cols-1 md:grid-cols-3 gap-4 mb-2";

        section.items.forEach(item => {
            const card = document.createElement('a');
            card.href = item.url;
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
                        <i class="fa-solid fa-arrow-up-right-from-square opacity-60"></i>
                    </div>
                    <div class="z-10">
                        <h4 class="text-2xl font-bold">${item.title}</h4>
                        <p class="text-sm opacity-90 mt-1">Klik untuk chat</p>
                    </div>
                    <i class="${item.icon} absolute -bottom-4 -right-4 text-9xl opacity-20 rotate-12"></i>
                `;

            } else {
                card.className = `${baseClasses} bg-white/60 dark:bg-zinc-800/60 backdrop-blur-md flex items-center gap-5`;
                
                card.innerHTML = `
                    <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-inner shrink-0 transition-colors group-hover:bg-[var(--accent)] group-hover:text-white bg-gray-100 text-gray-600 dark:bg-zinc-700 dark:text-gray-300">
                        <i class="${item.icon}"></i>
                    </div>
                    <div class="grow">
                        <h4 class="font-bold text-lg text-gray-800 dark:text-white leading-tight">${item.title}</h4>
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

    colorPickerInput.addEventListener('input', (e) => {
        const selectedColor = e.target.value;
        // Update variable CSS
        root.style.setProperty('--accent', selectedColor);
        // Update warna indikator tombol
        colorDisplay.style.backgroundColor = selectedColor;
    });

    themeToggleBtn.addEventListener('click', () => {
        root.classList.toggle('dark');
        const isDark = root.classList.contains('dark');
        themeToggleBtn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    });
});