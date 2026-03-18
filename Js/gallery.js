// gallery.js
let currentImages = [];
let currentImageIndex = 0;
let isMagnified = false;

// Create popup when page loads
document.addEventListener('DOMContentLoaded', function() {
    createGalleryPopup();
});

function openGallery(element) {
    console.log('Opening gallery...');
    
    // Get images from data attribute
    const imagesData = element.getAttribute('data-images');
    console.log('Images:', imagesData);
    
    if (!imagesData) {
        alert('No images found for this achievement');
        return;
    }
    
    try {
        currentImages = JSON.parse(imagesData);
    } catch(e) {
        console.error('Error parsing images:', e);
        return;
    }
    
    currentImageIndex = 0;
    isMagnified = false;
    
    const popup = document.getElementById('galleryPopup');
    if (popup) {
        updateGalleryImage();
        popup.classList.add('active');
        document.body.style.overflow = 'hidden';
    } else {
        console.error('Popup not found!');
        createGalleryPopup();
        setTimeout(() => {
            updateGalleryImage();
            document.getElementById('galleryPopup').classList.add('active');
            document.body.style.overflow = 'hidden';
        }, 100);
    }
}

function createGalleryPopup() {
    if (document.getElementById('galleryPopup')) {
        return;
    }
    
    const popupHTML = `
        <div id="galleryPopup" class="gallery-popup" onclick="closeGallery(event)">
            <span class="close-btn">&times;</span>
            
            <div class="gallery-container">
                <button class="gallery-nav prev" onclick="changeImage(-1)">&#10094;</button>
                
                <div class="gallery-image-container">
                    <img id="galleryImage" class="gallery-image" src="" alt="Achievement">
                </div>
                
                <button class="gallery-nav next" onclick="changeImage(1)">&#10095;</button>
            </div>
            
            <div class="image-counter" id="imageCounter"></div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', popupHTML);
    
    const galleryImage = document.getElementById('galleryImage');
    if (galleryImage) {
        galleryImage.addEventListener('click', function(e) {
            e.stopPropagation();
            isMagnified = !isMagnified;
            this.classList.toggle('magnified', isMagnified);
        });
    }
}

function closeGallery(event) {
    if (event.target.classList.contains('gallery-popup') || 
        event.target.classList.contains('close-btn')) {
        const popup = document.getElementById('galleryPopup');
        if (popup) {
            popup.classList.remove('active');
            document.body.style.overflow = '';
            
            isMagnified = false;
            const img = document.getElementById('galleryImage');
            if (img) img.classList.remove('magnified');
        }
    }
}

function changeImage(direction) {
    if (!currentImages || currentImages.length === 0) return;
    
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) {
        currentImageIndex = currentImages.length - 1;
    } else if (currentImageIndex >= currentImages.length) {
        currentImageIndex = 0;
    }
    
    isMagnified = false;
    updateGalleryImage();
}

function updateGalleryImage() {
    const galleryImage = document.getElementById('galleryImage');
    const counter = document.getElementById('imageCounter');
    
    if (!galleryImage || !counter) return;
    
    if (currentImages.length > 0) {
        galleryImage.src = currentImages[currentImageIndex];
        galleryImage.classList.remove('magnified');
        
        if (currentImages.length > 1) {
            counter.textContent = `Image ${currentImageIndex + 1} of ${currentImages.length}`;
        } else {
            counter.textContent = '';
        }
    }
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    const popup = document.getElementById('galleryPopup');
    if (!popup || !popup.classList.contains('active')) {
        return;
    }
    
    if (e.key === 'Escape') {
        popup.classList.remove('active');
        document.body.style.overflow = '';
    } else if (e.key === 'ArrowLeft') {
        changeImage(-1);
    } else if (e.key === 'ArrowRight') {
        changeImage(1);
    }
});