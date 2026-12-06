// Script portofolio Fikrie Pujigista
document.addEventListener("DOMContentLoaded", () => {
  // 1. Tandai menu yang sedang dilihat saat halaman di-scroll
  const links = document.querySelectorAll("nav a[href^='#']");
  const sections = [...links]
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((a) => {
              const active = a.getAttribute("href") === "#" + entry.target.id;
              a.classList.toggle("active", active);
              if (active) a.setAttribute("aria-current", "true");
              else a.removeAttribute("aria-current");
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // 2. Jika gambar tidak ditemukan, beri tahu lewat console agar mudah dicek
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      console.warn("Gambar tidak ditemukan:", img.getAttribute("src"));
      img.style.minHeight = "120px";
    });
  });
});
