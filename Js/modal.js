document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById("imageModal");
    const img = document.getElementById("myImage");
    const modalImg = document.getElementById("magnifiedImage");
    const closeBtn = document.getElementsByClassName("close")[0];
    
    // Create audio element
    const audio = new Audio('audio/watermarked-e159425f-8ce6-431d-a4ba-59e343966906.mp3');
    audio.volume = 0.9;
    
    const staticImage = "pictures/Gemini_Generated_Image_3a5bcx3a5bcx3a5b-min (1).png";
    const gifImage = "pictures/gif/IMG_4749.GIF";
    
    // GIF duration
    const gifDuration = 5000; // Change this to match your GIF's duration
    const delayBeforeGif = 700; // 0.8 seconds delay
    
    let gifTimer;
    let delayTimer;
    let isPlaying = false;
    
    img.onclick = function() {
        // Set modal display to block with fade in
        modal.style.display = "block";
        modal.style.opacity = "0";
        
        // Fade in modal background
        setTimeout(function() {
            modal.style.opacity = "1";
        }, 10);
        
        // Reset image opacity
        modalImg.style.opacity = "0";
        modalImg.style.transform = "scale(0.95)";
        
        // Set the image source to static image first
        modalImg.src = staticImage;
        isPlaying = false;
        
        // Smooth fade in and scale up the static image
        setTimeout(function() {
            modalImg.style.opacity = "1";
            modalImg.style.transform = "scale(1)";
        }, 100);
        
        // Clear any existing timers
        if (delayTimer) clearTimeout(delayTimer);
        if (gifTimer) clearTimeout(gifTimer);
        
        // Set delay timer for 0.8 seconds
        delayTimer = setTimeout(function() {
            if (modal.style.display === "block") {
                // Fade out static image
                modalImg.style.opacity = "0";
                modalImg.style.transform = "scale(0.95)";
                
                // After fade out, load and fade in GIF
                setTimeout(function() {
                    // Change to GIF
                    modalImg.src = gifImage + '?t=' + new Date().getTime();
                    isPlaying = true;
                    
                    // Play audio
                    audio.currentTime = 0;
                    audio.play().catch(e => console.log("Audio autoplay failed:", e));
                    
                    // Fade in GIF with scale effect
                    setTimeout(function() {
                        modalImg.style.opacity = "1";
                        modalImg.style.transform = "scale(1)";
                    }, 50);
                    
                    // Set timer to stop the GIF after one loop
                    gifTimer = setTimeout(function() {
                        if (isPlaying && modal.style.display === "block") {
                            // Fade out GIF
                            modalImg.style.opacity = "0";
                            modalImg.style.transform = "scale(0.95)";
                            
                            // After fade out, change back to static image and fade in
                            setTimeout(function() {
                                modalImg.src = staticImage;
                                
                                setTimeout(function() {
                                    modalImg.style.opacity = "1";
                                    modalImg.style.transform = "scale(1)";
                                }, 50);
                                
                                // Stop audio
                                audio.pause();
                                audio.currentTime = 0;
                            }, 300);
                            
                            isPlaying = false;
                        }
                    }, gifDuration);
                    
                }, 300); // Wait for fade out to complete
            }
        }, delayBeforeGif); // 0.8 second delay
    }
    
    closeBtn.onclick = function() {
        // Clear all timers
        if (delayTimer) clearTimeout(delayTimer);
        if (gifTimer) clearTimeout(gifTimer);
        
        // Smooth fade out
        modalImg.style.opacity = "0";
        modalImg.style.transform = "scale(0.95)";
        modal.style.opacity = "0";
        
        setTimeout(function() {
            modal.style.display = "none";
            modalImg.src = "";
            modalImg.style.transform = "scale(1)"; // Reset transform
            audio.pause();
            audio.currentTime = 0;
            isPlaying = false;
        }, 300);
    }
    
    modal.onclick = function(event) {
        if (event.target === modal) {
            // Clear all timers
            if (delayTimer) clearTimeout(delayTimer);
            if (gifTimer) clearTimeout(gifTimer);
            
            // Smooth fade out
            modalImg.style.opacity = "0";
            modalImg.style.transform = "scale(0.95)";
            modal.style.opacity = "0";
            
            setTimeout(function() {
                modal.style.display = "none";
                modalImg.src = "";
                modalImg.style.transform = "scale(1)"; // Reset transform
                audio.pause();
                audio.currentTime = 0;
                isPlaying = false;
            }, 300);
        }
    }
    
    document.onkeydown = function(event) {
        if (event.key === "Escape" && modal.style.display === "block") {
            // Clear all timers
            if (delayTimer) clearTimeout(delayTimer);
            if (gifTimer) clearTimeout(gifTimer);
            
            // Smooth fade out
            modalImg.style.opacity = "0";
            modalImg.style.transform = "scale(0.95)";
            modal.style.opacity = "0";
            
            setTimeout(function() {
                modal.style.display = "none";
                modalImg.src = "";
                modalImg.style.transform = "scale(1)"; // Reset transform
                audio.pause();
                audio.currentTime = 0;
                isPlaying = false;
            }, 300);
        }
    }
});