document.addEventListener('DOMContentLoaded', () => {
    const stickyHeader = document.getElementById('sticky-header');
    const mainImg = document.getElementById('main-image');
    const lens = document.getElementById('zoom-lens');
    const result = document.getElementById('zoom-result');
    const thumbnails = document.querySelectorAll('.thumb');

    // 1. Sticky Header Functionality
    window.addEventListener('scroll', () => {
        if (window.scrollY > window.innerHeight) {
            stickyHeader.classList.add('active');
        } else {
            stickyHeader.classList.remove('active');
        }
    });

    // 2. Carousel Thumbnail Switching
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            mainImg.src = this.src;
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            // Update zoom background when image changes
            result.style.backgroundImage = `url('${this.src}')`;
        });
    });

    // 3. Image Zoom Functionality
    mainImg.addEventListener('mousemove', moveLens);
    mainImg.addEventListener('mouseenter', () => {
        lens.style.display = 'block';
        result.style.display = 'block';
        result.style.backgroundImage = `url('${mainImg.src}')`;
    });
    mainImg.addEventListener('mouseleave', () => {
        lens.style.display = 'none';
        result.style.display = 'none';
    });

    function moveLens(e) {
        const pos = getCursorPos(e);
        let x = pos.x - (lens.offsetWidth / 2);
        let y = pos.y - (lens.offsetHeight / 2);

        // Prevent lens from going outside image
        if (x > mainImg.width - lens.offsetWidth) x = mainImg.width - lens.offsetWidth;
        if (x < 0) x = 0;
        if (y > mainImg.height - lens.offsetHeight) y = mainImg.height - lens.offsetHeight;
        if (y < 0) y = 0;

        lens.style.left = x + "px";
        lens.style.top = y + "px";

        // Calculate zoom ratio
        const cx = result.offsetWidth / lens.offsetWidth;
        const cy = result.offsetHeight / lens.offsetHeight;
        
        result.style.backgroundSize = (mainImg.width * cx) + "px " + (mainImg.height * cy) + "px";
        result.style.backgroundPosition = "-" + (x * cx) + "px -" + (y * cy) + "px";
    }

    function getCursorPos(e) {
        const rect = mainImg.getBoundingClientRect();
        return {
            x: e.pageX - rect.left - window.pageXOffset,
            y: e.pageY - rect.top - window.pageYOffset
        };
    }
});