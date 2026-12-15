module.exports = {
  // Oryginały mogą zawierać dane GPS. Galeria udostępnia wyłącznie wersje WebP.
  async redirects() {
    return [{
      source: "/images/budowa/:path*",
      destination: "/galeria#budowa",
      permanent: false,
    }];
  },
};
