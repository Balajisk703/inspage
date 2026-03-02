export const handleGetStarted = () => {
  window.open("https://app.instaxbot.com/register", "_blank");
};

export const scrollToSection = (sectionId: string) => {
  const id = sectionId.startsWith('#') ? sectionId.slice(1) : sectionId;
  const element = document.getElementById(id);

  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};
