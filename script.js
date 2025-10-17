// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    const timeElement = document.querySelector('[data-testid="test-user-time"]');
    const avatarImg = document.getElementById('avatar-img');
    const avatarUpload = document.getElementById('avatar-upload');

    // Function to update time in milliseconds
    function updateTime() {
        if (timeElement) {
            timeElement.textContent = Date.now();
        }
    }

    // Set initial time
    updateTime();
    
    // Update time every second (1000ms) for reasonable updates
    setInterval(updateTime, 1000);

    // Handle avatar image upload
    if (avatarUpload && avatarImg) {
        avatarUpload.addEventListener('change', (event) => {
            const file = event.target.files[0];
            
            if (file && file.type.startsWith('image/')) {
                // Create a temporary URL for the uploaded image
                const imageUrl = URL.createObjectURL(file);
                
                // Update the image source
                avatarImg.src = imageUrl;
                
                // Update alt text for accessibility
                avatarImg.alt = `Uploaded profile photo of Emmanuel Abel`;
                
                // Optional: Log for debugging
                console.log('Avatar updated successfully');
                
                // Clean up the object URL after image loads to free memory
                avatarImg.onload = () => {
                    URL.revokeObjectURL(imageUrl);
                };
            } else {
                alert('Please select a valid image file');
            }
        });
    }

    // Add keyboard navigation enhancement for social links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('keydown', (event) => {
            // Ensure proper keyboard interaction (Enter key)
            if (event.key === 'Enter') {
                link.click();
            }
        });
    });

    //Add smooth scroll behavior for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add animation on load (optional enhancement)
    const profileCard = document.querySelector('[data-testid="test-profile-card"]');
    if (profileCard) {
        profileCard.style.opacity = '0';
        profileCard.style.transform = 'translateY(20px)';
        
        // Fade in animation
        setTimeout(() => {
            profileCard.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            profileCard.style.opacity = '1';
            profileCard.style.transform = 'translateY(0)';
        }, 100);
    }
});