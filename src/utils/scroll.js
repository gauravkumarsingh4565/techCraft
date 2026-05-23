export const scrollToSection = (e, sectionId, callback) => {
  e.preventDefault();
  if (callback) callback();
  const section = document.getElementById(sectionId);
  if (section) {
    const navHeight = 90; // Adjust for sticky navbar
    const sectionTop = section.getBoundingClientRect().top + window.pageYOffset - navHeight;
    window.scrollTo({
      top: sectionTop,
      behavior: 'smooth'
    });
  }
};
