window.addEventListener("load", () => {

    // Hero Animation
    motion.animate(".hero-content", 
        { opacity: [0, 1], y: [50, 0] },
        { duration: 1 }
    );

    // Card Stagger Animation
    motion.animate(".card",
        { opacity: [0, 1], y: [50, 0] },
        { delay: motion.stagger(0.3), duration: 0.8 }
    );

});