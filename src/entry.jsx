if (/^\/v2\/?$/.test(location.pathname)) {
  import('./gallery/Gallery.jsx')
} else {
  import('./main.jsx')
}
