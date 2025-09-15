const quotes = [
    {
        text: "The only way to do great work is to love what you do",
        author: "Steve Jobs"
    },
    {
        text: "Life is what happens when you're busy making other plans",
        author: "John Lennon"
    },
    {
        text: "The future belongs to those who believe in the beauty of their dreams",
        author: "Eleanor Roosevelt"
    },
    {
        text: "Spread love everywhere you go. Let no one ever come to you without leaving happier",
        author: "Mother Teresa"
    },
    {
        text: "The only thing we have to fear is fear itself",
        author: "Franklin D. Roosevelt"
    },
    {
        text: "Be the change that you wish to see in the world",
        author: "Mahatma Gandhi"
    },
    {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts",
        author: "Winston Churchill"
    }
];

const backgroundColors = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
];

const imageColors = ['667eea', 'f093fb', '4facfe', '43e97b', 'fa709a', 'a8edea', 'ffecd2'];

let currentQuoteIndex = 0;
let quoteText, quoteAuthor, quoteContainer, newQuoteBtn, quoteImage;

function getRandomQuote() {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * quotes.length);
    } while (newIndex === currentQuoteIndex && quotes.length > 1);
    
    currentQuoteIndex = newIndex;
    return quotes[currentQuoteIndex];
}

function getRandomColor() {
    return backgroundColors[Math.floor(Math.random() * backgroundColors.length)];
}

function getRandomImageColor() {
    return imageColors[Math.floor(Math.random() * imageColors.length)];
}

function updateQuoteImage(color) {
    quoteImage.src = `https://placehold.co/600x250/${color}/white?text=Inspirational+Quote`;
    quoteImage.alt = `Inspirational quote background with ${color} gradient and motivational text`;
}

function changeQuote() {
    quoteContainer.classList.add('fade-out');
    
    setTimeout(() => {
        const newQuote = getRandomQuote();
        const newColor = getRandomColor();
        const imageColor = getRandomImageColor();
        
        document.body.style.background = newColor;
        quoteText.textContent = `"${newQuote.text}"`;
        quoteAuthor.textContent = `- ${newQuote.author}`;
        updateQuoteImage(imageColor);
        
        quoteContainer.classList.remove('fade-out');
        quoteContainer.classList.add('fade-in');
        
        setTimeout(() => {
            quoteContainer.classList.remove('fade-in');
        }, 500);
        
    }, 500);
}

function initializeApp() {
    quoteText = document.getElementById('quoteText');
    quoteAuthor = document.getElementById('quoteAuthor');
    quoteContainer = document.getElementById('quoteContainer');
    newQuoteBtn = document.getElementById('newQuoteBtn');
    quoteImage = document.querySelector('.quote-image');
    
    newQuoteBtn.addEventListener('click', changeQuote);
    
    const randomQuote = getRandomQuote();
    const randomColor = getRandomColor();
    const imageColor = getRandomImageColor();
    
    quoteText.textContent = `"${randomQuote.text}"`;
    quoteAuthor.textContent = `- ${randomQuote.author}`;
    document.body.style.background = randomColor;
    updateQuoteImage(imageColor);
    
    setInterval(changeQuote, 30000);
}

document.addEventListener('DOMContentLoaded', initializeApp);
