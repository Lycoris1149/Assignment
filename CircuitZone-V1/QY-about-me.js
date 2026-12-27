/* QY About Me - JavaScript */

// Note: QY-about-me.html has the shared header/footer markup pasted directly
// into the page (it does not use #header-placeholder/#footer-placeholder),
// so the fetch()-based partial loader that used to live here was dead code —
// document.getElementById('header-placeholder') always returned null on this
// page. It's been removed. (It would also have failed if this file were
// opened directly via file:// instead of a local server.)

// Shared group search function
// Based on BT-about-me.js

function performSearch() {

    var input = document.getElementById("searchInput");

    var q = input ? input.value.trim() : "";

    if (q) {

        localStorage.setItem("searchQuery", q);

        window.location.href = "product-page.html";

    } else {

        alert("Please enter a product name to search.");

    }

}


// Create Back to Top button
function createBackToTopButton() {

    var button = document.createElement("button");

    button.textContent = "↑ Back to Top";

    button.type = "button";

    button.id = "backToTop";

    button.style.display = "none";

    document.body.appendChild(button);


    // Show button after scrolling down
    window.addEventListener("scroll", function() {

        if (window.scrollY > 300) {

            button.style.display = "block";

        } else {

            button.style.display = "none";

        }

    });


    // Scroll back to the top
    button.addEventListener("click", function() {

        var reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({

            top: 0,

            behavior: reduceMotion ? "auto" : "smooth"

        });

    });

}


// Run after the page loads
document.addEventListener("DOMContentLoaded", function() {

    createBackToTopButton();

});
