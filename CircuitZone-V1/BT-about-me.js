// BT-about-me.js
// Scripts for the portfolio page (BT-about-me.html).

// Load the shared header and footer into their placeholders (same loader as home-page.html)
function loadPartial(id, file) {
  var el = document.getElementById(id);
  if (!el) return;
  fetch(file)
    .then(function(r) { return r.text(); })
    .then(function(html) {
      el.innerHTML = html;
      // scripts inserted with innerHTML do not run, so copy each one into the page
      el.querySelectorAll('script').forEach(function(old) {
        var s = document.createElement('script');
        if (old.src) { s.src = old.src; } else { s.textContent = old.textContent; }
        document.head.appendChild(s);
        old.remove();
      });
    })
    .catch(function(e) { console.warn(e); });
}

loadPartial('header-placeholder', 'header.html');
loadPartial('footer-placeholder', 'footer.html');

// Search box in the header: save the keyword and open the products page
function performSearch() {
  var input = document.getElementById('searchInput');
  var q = input ? input.value.trim() : '';
  if (q) {
    localStorage.setItem('searchQuery', q);
    window.location.href = 'product-page.html';
  } else {
    alert('Please enter a product name to search.');
  }
}
