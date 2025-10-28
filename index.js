let btn = document.querySelector("#new-quote");
let quote = document.querySelector(".quote");
let person = document.querySelector(".person");
const quotes = [
  {
    "quote": "Believe you can and you're halfway there.",
    "person": "Theodore Roosevelt"
  },
  {
    "quote": "The only person you are destined to become is the person you decide to be.",
    "person": "Ralph Waldo Emerson"
  },
  {
    "quote": "You miss 100% of the shots you don't take.",
    "person": "Wayne Gretzky"
  },
  {
    "quote": "All our dreams can come true if we have the courage to pursue them.",
    "person": "Walt Disney"
  },
  {
    "quote": "It does not matter how slowly you go, so long as you do not stop.",
    "person": "Confucius"
  },
  {
    "quote": "Success is walking from failure to failure with no loss of enthusiasm.",
    "person": "Winston Churchill"
  },
  {
    "quote": "Be yourself; everyone else is already taken.",
    "person": "Oscar Wilde"
  },
  {
    "quote": "The journey of a thousand miles begins with one step.",
    "person": "Lao Tzu"
  },
  {
    "quote": "Education is the most powerful weapon which you can use to change the world.",
    "person": "Nelson Mandela"
  },
  {
    "quote": "Genius is one percent inspiration, ninety-nine percent perspiration.",
    "person": "Thomas Edison"
  },
  {
    "quote": "Whatever you are, be a good one.",
    "person": "Abraham Lincoln"
  },
  {
    "quote": "I have a dream.",
    "person": "Martin Luther King Jr"
  },
  {
    "quote": "Simplicity is the ultimate sophistication.",
    "person": "Leonardo da Vinci"
  },
  {
    "quote": "It's fun to do the impossible.",
    "person": "Walt Disney"
  },
  {
    "quote": "Nothing is impossible. The word itself says I'm possible.",
    "person": "Audrey Hepburn"
  },
  {
    "quote": "Never bend your head. Always hold it high. Look the world straight in the eye.",
    "person": "Helen Keller"
  },
  {
    "quote": "You are never too old to set another goal or to dream a new dream.",
    "person": "C.S. Lewis"
  },
  {
    "quote": "Life is like riding a bicycle. To keep your balance, you must keep moving.",
    "person": "Albert Einstein"
  },
  {
    "quote": "Tough times never last, but tough people do.",
    "person": "Robert H. Schuller"
  },
  {
    "quote": "The greatest wealth is to live content with little.",
    "person": "Plato"
  }
]


btn.addEventListener("click", function(){
    let random = Math.floor(Math.random() * quotes.length);

    quote.innerText = quotes[random].quote;
    person.innerText = quotes[random].person;
})
