let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');
let website = document.querySelector('.website');
let main = document.querySelector('.main');

window.addEventListener('scroll', function () {
    let value = scrollY;

    stars.style.left = value + 'px';
    moon.style.top = value * 4 + 'px';
    mountains3.style.top = value * 2 + 'px';
    mountains4.style.top = value * 1.5 + 'px';
    river.style.top = value + 'px';
    boat.style.top = value + 'px';
    boat.style.left = value * 3 + 'px';
    website.style.fontSize = Math.min(value, 67) + 'px';

    
    if (scrollY >= 67) {
        website.style.fontSize = '67px';
        website.style.position = 'fixed';

        if (scrollY >= 478) {
            website.style.display = 'none';
        } else {
            website.style.display = 'block';
        }
    } 

    // Background color (ده أهم جزء – لازم يكون برا الشرط اللي فوق)
    if (scrollY >= 170) {
        main.style.background = 'linear-gradient(#376281, #10001f)';
    } else {
        main.style.background = 'linear-gradient(#200016, #10001f)';
    }
});
