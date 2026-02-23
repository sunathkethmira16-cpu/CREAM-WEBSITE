// Main JavaScript functionality

document.addEventListener('DOMContentLoaded', () => {
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            
            // Toggle icon between bars and times
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            }
        });
    }

    // Navbar scroll effect for index page
    const navbar = document.getElementById('navbar');
    // Only apply transparency effect if it starts transparent (index page)
    if (navbar && navbar.classList.contains('bg-transparent')) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.remove('bg-transparent', 'py-4', 'text-white');
                navbar.classList.add('bg-white', 'py-2', 'shadow-md', 'text-gray-800');
                
                // Keep logo gold part gold
                const logoItems = navbar.querySelectorAll('a, button');
                logoItems.forEach(item => {
                    if(!item.classList.contains('bg-gold')) {
                        // Not the button
                        if(item.classList.contains('text-white')) {
                            item.classList.remove('text-white');
                            item.classList.add('text-gray-800');
                        }
                    }
                });
            } else {
                navbar.classList.add('bg-transparent', 'py-4', 'text-white');
                navbar.classList.remove('bg-white', 'py-2', 'shadow-md', 'text-gray-800');
            }
        });
    }
});
