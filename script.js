// =========================
// MOBILE MENU
// =========================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");
const overlay = document.querySelector(".menu-overlay");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");
    overlay.classList.toggle("active");

    if(navbar.classList.contains("active")){
        menuBtn.innerHTML =
        '<i class="fas fa-times"></i>';
    }else{
        menuBtn.innerHTML =
        '<i class="fas fa-bars"></i>';
    }

});

overlay.addEventListener("click", () => {

    navbar.classList.remove("active");
    overlay.classList.remove("active");

    menuBtn.innerHTML =
    '<i class="fas fa-bars"></i>';

});
// =========================
// STICKY HEADER
// =========================

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if (window.scrollY > 80) {

        header.style.background = "rgba(2,4,13,.95)";
        header.style.boxShadow = "0 5px 20px rgba(0,229,255,.15)";

    } else {

        header.style.background = "rgba(0,0,0,.3)";
        header.style.boxShadow = "none";
    }

});

// =========================
// COUNTER ANIMATION
// =========================
document.addEventListener("DOMContentLoaded", () => {

    const counters = document.querySelectorAll(".counter");

    const startCounters = () => {

        counters.forEach(counter => {

            const target = parseInt(counter.dataset.target);

            let current = 0;

            const increment = target / 100;

            const updateCounter = () => {

                current += increment;

                if(current < target){

                    counter.innerText = Math.ceil(current);

                    requestAnimationFrame(updateCounter);

                }else{

                    counter.innerText = target;
                }

            };

            updateCounter();

        });

    };

    const statsSection = document.querySelector(".stats");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                startCounters();

                observer.unobserve(statsSection);

            }

        });

    }, {
        threshold: 0.4
    });

    observer.observe(statsSection);

});
// =========================
// INTERSECTION OBSERVER
// =========================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            if (entry.target.classList.contains("stats")) {
                runCounter();
            }
        }

    });

}, {
    threshold: 0.3
});

// =========================
// REVEAL ELEMENTS
// =========================

const revealElements = document.querySelectorAll(
`
.card,
.feature-box,
.stat-box,
.testimonial-box,
.section-title
`
);

revealElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "all 1s ease";

    observer.observe(el);

});

// =========================
// ADD SHOW CLASS
// =========================

const style = document.createElement("style");

style.innerHTML = `
.show{
opacity:1 !important;
transform:translateY(0) !important;
}
`;

document.head.appendChild(style);

// =========================
// ACTIVE MENU LINK
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {

            link.classList.add("active");
        }

    });

});

// =========================
// PARALLAX HERO
// =========================

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    let offset = window.pageYOffset;

    hero.style.backgroundPositionY = offset * 0.5 + "px";

});

// =========================
// BUTTON RIPPLE EFFECT
// =========================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-5px) scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0px) scale(1)";
    });

});

// =========================
// FLOATING EFFECT
// =========================

const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {

    card.style.animation =
        `floating 4s ease-in-out infinite ${index * 0.2}s`;

});

const floatStyle = document.createElement("style");

floatStyle.innerHTML = `
@keyframes floating{

0%{
transform:translateY(0px);
}

50%{
transform:translateY(-10px);
}

100%{
transform:translateY(0px);
}

}
`;

document.head.appendChild(floatStyle);

// =========================
// SCROLL TO TOP BUTTON
// =========================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
right:20px;
bottom:20px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#00e5ff;
color:#000;
font-size:20px;
cursor:pointer;
display:none;
z-index:9999;
font-weight:bold;
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =========================
// PAGE LOADED EFFECT
// =========================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "1s";
        document.body.style.opacity = "1";

    }, 100);

});

console.log("🚀 Stackly Gaming Loaded Successfully");

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if(window.scrollY > 50){
        header.style.background = "#000";
    }else{
        header.style.background = "#050816";
    }

});


const reveals =
document.querySelectorAll(".reveal");

window.addEventListener("scroll",()=>{

    reveals.forEach((item)=>{

        const top =
        item.getBoundingClientRect().top;

        const windowHeight =
        window.innerHeight;

        if(top < windowHeight - 100){

            item.classList.add("active");
        }

    });

});


/* =========================
   LOADER
========================= */

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    setTimeout(() => {

        loader.classList.add("hide");

        setTimeout(() => {

            loader.style.display = "none";

        }, 800);

    }, 2500);

});
