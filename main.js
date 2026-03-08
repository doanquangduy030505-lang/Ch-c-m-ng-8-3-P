onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
  };
  // === ĐOM ĐÓM BAY RA TỪ HOA ===
const firefliesContainer = document.querySelector(".fireflies");
const totalFireflies = 25; // số tia sáng

for (let i = 0; i < totalFireflies; i++) {
  const firefly = document.createElement("div");
  firefly.classList.add("firefly");

  // vị trí ban đầu gần hoa (tùy vào vị trí hoa trong ảnh)
  firefly.style.left = 48 + Math.random() * 4 + "%";
  firefly.style.top = 55 + Math.random() * 10 + "%";

  // ngẫu nhiên hướng và tốc độ
  firefly.style.animationDuration = 4 + Math.random() * 4 + "s";
  firefly.style.animationDelay = Math.random() * 3 + "s";
  firefly.style.filter = `blur(${Math.random() * 1.5}px)`;
  
  firefliesContainer.appendChild(firefly);
}
