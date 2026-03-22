const scene = document.getElementById("scene");
const revealItems = document.querySelectorAll(".reveal");

if (scene) {
  const updateScene = (clientX, clientY) => {
    const { left, top, width, height } = scene.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;

    scene.style.transform = `
      rotateX(${(-y * 10).toFixed(2)}deg)
      rotateY(${(x * 14).toFixed(2)}deg)
      translateZ(0)
    `;
  };

  scene.addEventListener("pointermove", (event) => {
    updateScene(event.clientX, event.clientY);
  });

  scene.addEventListener("pointerleave", () => {
    scene.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0)";
  });
}

if (revealItems.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
