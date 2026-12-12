/* Profile banner artwork (Biisoni, 2026-11-24, Banners.rar). The JPEGs in a/banners/ are cropped from the 2172×724 PNGs
   (black margin and rounded corners removed, each image's own corner radius), 1800 px wide, JPEG quality 90.
   2026-12-12: served as files next to this script instead of inlined data URIs (about 520 kB less on every page load),
   so a picture loads only when a banner with it is shown. tools/build-private.mjs copies a/banners/ to the site.
   ratio = width / height: banners with art are shown whole at that aspect ratio (a/cosmetics.js sets it,
   .pc-banner.art / .pv-banner.art in a/style.css). */
(() => {
const here = (document.currentScript && document.currentScript.src) || new URL('../a/banner-art.js', location.href).href;
const pic = name => new URL('banners/' + name + '.jpg', here).href;
OP.BANNER_ART = {
  vihko: { ratio: 4.878, src: pic('vihko') },
  jarvi: { ratio: 4.986, src: pic('jarvi') },
  kuusikko: { ratio: 4.986, src: pic('kuusikko') },
  auringonlasku: { ratio: 5.099, src: pic('auringonlasku') },
  kaupunkiyo: { ratio: 5.114, src: pic('kaupunkiyo') },
  kaavat: { ratio: 5.028, src: pic('kaavat') },
  tahdet: { ratio: 5.158, src: pic('tahdet') },
  revontulet: { ratio: 5.158, src: pic('revontulet') }
};
})();
