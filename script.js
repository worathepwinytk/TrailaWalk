/* ==========================================================
   TrailScape
   Main JavaScript
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       Elements
    ===================================== */

    const header = document.querySelector("header");

    const menuBtn = document.querySelector(".menu-btn");

    const navLinks = document.querySelector(".nav-links");

    const backToTop = document.querySelector(".back-to-top");

    const searchForm = document.querySelector(".search-box");

    const sections = document.querySelectorAll("section[id]");

    const navItems = document.querySelectorAll(".nav-links a");

    /* =====================================
       Sticky Header
    ===================================== */

    function handleHeader(){

        if(window.scrollY > 50){

            header.classList.add("scrolled");

        }else{

            header.classList.remove("scrolled");

        }

    }

    handleHeader();

    window.addEventListener("scroll", handleHeader);

    /* =====================================
       Mobile Menu
    ===================================== */

    if(menuBtn){

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            const icon = menuBtn.querySelector("i");

            if(navLinks.classList.contains("active")){

                icon.classList.remove("fa-bars");

                icon.classList.add("fa-xmark");

            }else{

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            }

        });

    }

    /* =====================================
       Close Mobile Menu
    ===================================== */

    navItems.forEach(link=>{

        link.addEventListener("click",()=>{

            navLinks.classList.remove("active");

            const icon = menuBtn?.querySelector("i");

            if(icon){

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            }

        });

    });

    /* =====================================
       Back To Top
    ===================================== */

    function toggleBackButton(){

        if(window.scrollY > 500){

            backToTop?.classList.add("show");

        }else{

            backToTop?.classList.remove("show");

        }

    }

    toggleBackButton();

    window.addEventListener("scroll",toggleBackButton);

    backToTop?.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

    /* =====================================
       Smooth Scroll
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

        anchor.addEventListener("click",function(e){

            const target = document.querySelector(this.getAttribute("href"));

            if(!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth",

                block:"start"

            });

        });

    });

    /* =====================================
       Active Navigation
    ===================================== */

    function updateActiveNav(){

        let current = "";

        sections.forEach(section=>{

            const top = section.offsetTop - 120;

            const height = section.offsetHeight;

            if(window.scrollY >= top){

                current = section.getAttribute("id");

            }

        });

        navItems.forEach(link=>{

            link.classList.remove("active");

            if(link.getAttribute("href")==="#" + current){

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll",updateActiveNav);

    updateActiveNav();

    /* =====================================
       Search Form
    ===================================== */

    searchForm?.addEventListener("submit",(e)=>{

        e.preventDefault();

        const input = searchForm.querySelector("input");

        const keyword = input.value.trim();

        if(keyword===""){

            alert("Please enter a destination or trail.");

            input.focus();

            return;

        }

        console.log("Searching:",keyword);

        // Future:
        // window.location.href =
        // `search.html?q=${encodeURIComponent(keyword)}`;

    });

    /* =====================================
       Scroll Reveal Animation
    ===================================== */

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("fade-in");

                observer.unobserve(entry.target);

            }

        });

    },{

        threshold:0.15

    });

    document.querySelectorAll(

        ".card, .destination, .newsletter-box"

    ).forEach(el=>{

        observer.observe(el);

    });

    /* =====================================
       Current Year
    ===================================== */

    const year = document.querySelector("#year");

    if(year){

        year.textContent = new Date().getFullYear();

    }

});