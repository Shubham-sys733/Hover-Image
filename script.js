function throttle(fn, delay) {
    let lastCall = 0;
    let timeoutId;

    return function (...args) {
        const now = Date.now();
        const remaining = delay - (now - lastCall);

        if (remaining <= 0) {
            if (timeoutId) {
                clearTimeout(timeoutId);
                timeoutId = null;
            }

            lastCall = now;
            fn.apply(this, args);
        } else if (!timeoutId) {
            timeoutId = setTimeout(() => {
                lastCall = Date.now();
                timeoutId = null;
                fn.apply(this, args);
            }, remaining);
        }
    };
}

document.querySelector('#center')
.addEventListener('mousemove', throttle(function (dets) {

    console.log('moved!');

    var div = document.createElement("div");
    div.classList.add('imagediv');
    div.style.left = dets.clientX + 'px';
    div.style.top = dets.clientY + 'px';

    var img = document.createElement("img");
    img.setAttribute("src", "https://images.unsplash.com/photo-1771199918875-58c95dbee206?w=1000&auto=format&fit=crop&q=60");

    div.appendChild(img);
    document.body.appendChild(div);

    // ✅ Correct GSAP syntax
    gsap.to(img, {
        y: "0%",
        ease: "power1.out",
        duration: 0.6
    });

    gsap.to(img, {
        y: "100%",
        delay: 0.6,
        ease: "power2.out",
        duration: 0.6
    });

    setTimeout(function () {
        div.remove();
    }, 1000);

}, 400));