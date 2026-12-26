/* QY About Me - JavaScript */

// Shared group loader, same as home-page.html
// Based on the loader in BT-about-me.js

function loadPartial(id, file) {

    var el = document.getElementById(id);

    if (!el) {
        return;
    }

    fetch(file)
        .then(function(response) {

            if (!response.ok) {
                throw new Error("Unable to load " + file);
            }

            return response.text();

        })
        .then(function(html) {

            el.innerHTML = html;

            // Run scripts included in the shared HTML
            el.querySelectorAll("script").forEach(function(oldScript) {

                var newScript = document.createElement("script");

                if (oldScript.src) {

                    newScript.src = oldScript.src;

                } else {

                    newScript.textContent = oldScript.textContent;

                }

                document.head.appendChild(newScript);

                oldScript.remove();

            });

        })
        .catch(function(error) {

            console.warn(error);

        });

}


// Load shared header and footer
loadPartial("header-placeholder", "header.html");

loadPartial("footer-placeholder", "footer.html");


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