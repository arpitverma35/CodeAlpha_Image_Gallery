document.addEventListener('DOMContentLoaded', () => {

    // --- DOM Element Selection ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxOverlay = document.getElementById('lightbox-overlay');
    const lightboxImg = document.getElementById('lightbox-img');
    const captionElement = document.getElementById('caption');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    // --- State Management ---
    let currentImageIndex = 0;
    let visibleImages = []; // This will hold the currently visible items for lightbox nav

    // --- Filtering Logic ---
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.filter;
            filterGallery(filter);
        });
    });

    function filterGallery(category) {
        visibleImages = []; // Reset the visible images array
        
        galleryItems.forEach(item => {
            const itemCategory = item.dataset.category;

            const shouldShow = (category === 'all' || itemCategory === category);
            
            // Animate hide/show
            if (item.classList.contains('hide') && shouldShow) {
                // Show item
                item.classList.remove('hide');
                item.style.display = 'block'; // Make it visible for animation
            } else if (!item.classList.contains('hide') && !shouldShow) {
                // Hide item
                item.classList.add('hide');
                // Use setTimeout to set display:none after the animation ends
                setTimeout(() => {
                    item.style.display = 'none';
                }, 400); // Must match transition duration in CSS
            }

            if (shouldShow) {
                visibleImages.push(item);
            }
        });
    }

    // --- Lightbox Logic ---
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Find the index in the *currently visible* images
            currentImageIndex = visibleImages.indexOf(item);
            showLightbox();
        });
    });

    function showLightbox() {
        if (currentImageIndex < 0 || currentImageIndex >= visibleImages.length) {
            return; // Exit if index is invalid
        }
        const item = visibleImages[currentImageIndex];
        const img = item.querySelector('img');
        lightboxImg.src = img.dataset.full;
        captionElement.textContent = img.dataset.caption;
        
        lightboxOverlay.classList.remove('hidden');
        document.addEventListener('keydown', handleKeyPress);
    }

    function hideLightbox() {
        lightboxOverlay.classList.add('hidden');
        document.removeEventListener('keydown', handleKeyPress);
    }

    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % visibleImages.length;
        showLightbox();
    }

    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + visibleImages.length) % visibleImages.length;
        showLightbox();
    }
    
    // --- Event Handlers & Listeners ---
    function handleKeyPress(e) {
        if (e.key === 'Escape') hideLightbox();
        else if (e.key === 'ArrowRight') showNextImage();
        else if (e.key === 'ArrowLeft') showPrevImage();
    }

    closeBtn.addEventListener('click', hideLightbox);
    nextBtn.addEventListener('click', showNextImage);
    prevBtn.addEventListener('click', showPrevImage);
    lightboxOverlay.addEventListener('click', (e) => {
        if (e.target === lightboxOverlay) {
            hideLightbox();
        }
    });

    // --- Initial Setup ---
    // Initialize gallery to show all items on page load
    filterGallery('all'); 
});