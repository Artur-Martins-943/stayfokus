document.addEventListener('DOMContentLoaded', () => {
  const cardsList = document.getElementById('cardList');
  if (!cardsList) {
    console.error('UL cardList não encontrada');
    return;
  }

  const cards = cardsList.querySelectorAll('li');
  let currentIndex = Math.floor(cards.length / 2);

  function updateCenter() {
    cards.forEach((card, index) => {
      card.classList.toggle('center', index === currentIndex);
    });

    const activeCard = cards[currentIndex];
    const containerWidth = cardsList.clientWidth;

    cardsList.scrollLeft =
      activeCard.offsetLeft -
      containerWidth / 2 +
      activeCard.offsetWidth / 2;
  }

  document.querySelector('.prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    updateCenter();
  });

  document.querySelector('.next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % cards.length;
    updateCenter();
  });

  updateCenter();
});

