document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.slider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const slides = document.querySelectorAll('.slide');

    let slideIndex = 0;
    const slidesPerPage = 5; // How many slides to show at once
    const totalSlides = slides.length;

    // Function to update the slider position
    function updateSlider() {
        const slideWidth = slides[0].offsetWidth + (parseFloat(getComputedStyle(slides[0]).marginRight) * 2);
        const offset = -slideIndex * slideWidth;
        slider.style.transform = `translateX(${offset}px)`;
    }

    // Event listener for the "Next" button
    nextBtn.addEventListener('click', () => {
        if (slideIndex < totalSlides - slidesPerPage) {
            slideIndex++;
        } else {
            slideIndex = 0; // Loop back to the beginning
        }
        updateSlider();
    });

    // Event listener for the "Previous" button
    prevBtn.addEventListener('click', () => {
        if (slideIndex > 0) {
            slideIndex--;
        } else {
            slideIndex = totalSlides - slidesPerPage; // Loop to the end
        }
        updateSlider();
    });

    // Initial call to set the slider position
    updateSlider();
});




