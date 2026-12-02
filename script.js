        // =========================================
        // 1. Dark / Light Theme Toggle (LocalStorage সহ)
        // =========================================
        const themeToggleBtn = document.getElementById('theme-toggle');
        const body = document.body;

        // আগে থেকে লাইট থিম সেভ করা থাকলে লোড করবে
        if (localStorage.getItem('portfolio-theme') === 'light') {
        body.classList.add('light-theme');
        themeToggleBtn.textContent = '🌙';
        }

        themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('light-theme');
        
        if (body.classList.contains('light-theme')) {
            themeToggleBtn.textContent = '🌙';
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            themeToggleBtn.textContent = '🌓';
            localStorage.setItem('portfolio-theme', 'dark');
        }
        });

        // =========================================
        // 2. Project Category Filtering
        // =========================================
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            // সব বাটন থেকে active ক্লাস সরিয়ে ক্লিক করা বাটনে যোগ করা
            filterButtons.forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');

            const selectedCategory = button.getAttribute('data-filter');

            projectCards.forEach((card) => {
            const cardCategory = card.getAttribute('data-category');
            
            if (selectedCategory === 'all' || selectedCategory === cardCategory) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
            });
        });
        });

        // =========================================
        // 3. Dynamic Role Switcher (Hero Section)
        // =========================================
        const roleTextElement = document.getElementById('role-text');
        const roles = [
        'Full-Stack & Applied AI Engineer',
        'Next.js & NestJS Developer',
        'Federated Learning & Edge AI Researcher'
        ];

        let roleIndex = 0;

        setInterval(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        roleTextElement.textContent = roles[roleIndex];
        }, 3000); // প্রতি ৩ সেকেন্ড পরপর রোল পরিবর্তন হবে

        // =========================================
        // 4. Interactive Contact Form Submission
        // =========================================
        const contactForm = document.getElementById('contact-form');
        const formStatus = document.getElementById('form-status');

        contactForm.addEventListener('submit', (event) => {
        event.preventDefault(); // পেজ রিলোড বন্ধ করবে

        const userName = document.getElementById('name').value.trim();

        if (userName) {
            formStatus.textContent = `Thank you, ${userName}! Your message has been received.`;
            contactForm.reset(); // ফর্মের ইনপুট খালি করবে

            // ৫ সেকেন্ড পর স্ট্যাটাস মেসেজ মুছে ফেলবে
            setTimeout(() => {
            formStatus.textContent = '';
            }, 5000);
        }
        });

        // =========================================
        // 5. Auto-Update Footer Year
        // =========================================
        const yearSpan = document.getElementById('year');
        if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
        }   