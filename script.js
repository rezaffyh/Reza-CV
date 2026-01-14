const sections = document.querySelectorAll("section");

sections.forEach(section => {
    section.addEventListener("mouseenter", () => {
        section.style.backgroundColor = "#f5f7fa";
        section.style.borderRadius = "6px";
        section.style.padding = "10px";
        section.style.transition = "0.3s";
    });

    section.addEventListener("mouseleave", () => {
        section.style.backgroundColor = "transparent";
        section.style.padding = "0";
    });
});
