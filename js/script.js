// Smooth scroll
document.querySelectorAll("a[href^='#']").forEach(link=>{
    link.addEventListener("click",e=>{
        e.preventDefault();
        document.querySelector(link.getAttribute("href")).scrollIntoView({behavior:"smooth"});
        const navLinks = document.querySelector(".nav-links");
        if(navLinks.classList.contains("active")) navLinks.classList.remove("active");
    });
});

// Reveal animation
function reveal(){
    document.querySelectorAll(".reveal").forEach(el=>{
        const top=el.getBoundingClientRect().top;
        if(top<window.innerHeight-100) el.classList.add("active");
    });
}
window.addEventListener("scroll",reveal);
reveal();

// Hamburger toggle
const hamburger=document.querySelector('.hamburger');
const navLinks=document.querySelector('.nav-links');
hamburger.addEventListener('click',()=>navLinks.classList.toggle('active'));

// Back-to-top button
const topBtn=document.getElementById("topBtn");
window.addEventListener("scroll",()=>{
    if(document.body.scrollTop>200||document.documentElement.scrollTop>200) topBtn.style.display="block";
    else topBtn.style.display="none";
});
topBtn.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
