function myFunction() {
    var x = document.getElementById("myHamburger");
    x.classList.toggle("show-menu");
}

document.addEventListener("DOMContentLoaded", function () {
    var menuLinks = document.querySelectorAll("#myHamburger a");
    var menuContainer = document.getElementById("myHamburger");

    menuLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            // Removes the class to close the menu instantly when a link is clicked
            menuContainer.classList.remove("show-menu");
        });
    });
});