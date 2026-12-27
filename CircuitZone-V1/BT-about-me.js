// BT-about-me.js
// Scripts for the portfolio page (BT-about-me.html).
//
// Note: BT-about-me.html has the shared header/footer markup pasted directly
// into the page (it does not use #header-placeholder/#footer-placeholder),
// so there is no fetch()-based partial loader here. That approach was removed
// because it was dead code on this page and would also fail if the file is
// opened directly via file:// instead of a local server.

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
