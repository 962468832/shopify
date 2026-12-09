
document.addEventListener('DOMContentLoaded', function(){
  var slide = document.querySelector('.slideshow__slide');
  if (slide) {
    slide.style.cursor = 'pointer';
    slide.addEventListener('click', function(e){
      if (e.target.closest('a,button')) return;
      window.location.href = '/collections/new-arrivals';
    });
  }

  // Rebrand any leftover imported mojioo / mojioo.co / themojioo.com brand mentions to PetPartyLab
  function replaceBrand(str) {
    if (!str || !/mojioo/i.test(str)) return str;
    return str
      .replace(/https?:\/\/(?:www\.)?(?:the)?mojioo\.co(?:m)?/gi, 'https://petpartylab.com')
      .replace(/(?:the)?mojioo\.co(?:m)?/gi, 'petpartylab.com')
      .replace(/\bMOJIOO\b/g, 'PETPARTYLAB')
      .replace(/\bmojioo\b/gi, 'PetPartyLab')
      .replace(/mojioo/gi, 'PetPartyLab');
  }

  function sanitizeDom(root) {
    if (!root) return;
    if (document.title && /mojioo/i.test(document.title)) {
      document.title = replaceBrand(document.title);
    }
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentNode;
      if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT)$/.test(parent.nodeName)) continue;
      if (/mojioo/i.test(node.nodeValue)) {
        node.nodeValue = replaceBrand(node.nodeValue);
      }
    }
    root.querySelectorAll('a[href*="mojioo" i]').forEach(function(a) {
      var href = a.getAttribute('href') || '';
      if (/^mailto:/i.test(href) || /mojioo\.co/i.test(href) || /themojioo\.com/i.test(href)) {
        a.setAttribute('href', replaceBrand(href));
      }
    });
  }

  sanitizeDom(document.body);
});
