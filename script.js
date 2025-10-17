const quotes = [
  `"The only way to do great work is to love what you do." – Steve Jobs`,
  `"Believe you can and you're halfway there." – Theodore Roosevelt`,
  `"Success is not final, failure is not fatal: it is the courage to continue that counts." – Winston Churchill`,
  `"Don't watch the clock; do what it does. Keep going." – Sam Levenson`,
  `"Hardships often prepare ordinary people for an extraordinary destiny." – C.S. Lewis`
];

const quoteText = document.getElementById('quote');
const newQuoteBtn = document.getElementById('new-quote');

newQuoteBtn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.classList.remove('fade');
  void quoteText.offsetWidth; // trigger reflow for animation
  quoteText.textContent = quotes[randomIndex];
  quoteText.classList.add('fade');
});

// Scroll animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.animate-on-scroll').forEach(section => {
  observer.observe(section);
});

