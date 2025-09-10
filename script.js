const themeToggle = document.querySelector(".theme-toggle");

//switch between dark and light theme
const toogleTheme = () => {
    const isDarkTheme = document.body.classList.toggle("dark-theme");
    themeToggle.querySelector("i").className = isDarkTheme ? "fa-solid fa-sun" : "fa-solid fa-moon";
};

themeToggle.addEventListener("click", toogleTheme);