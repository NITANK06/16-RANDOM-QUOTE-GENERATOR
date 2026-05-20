

const quoteText =
  document.getElementById("quote");

const authorText =
  document.getElementById("author");

const newQuoteBtn =
  document.getElementById("newQuoteBtn");

const tweetBtn =
  document.getElementById("tweetBtn");

const apiURL =
  "https://api.quotable.io/random";


const getQuote = async () => {

  try{


    const response =
      await fetch(apiURL);

    const data =
      await response.json();

  

    const {
      content,
      author
    } = data;

  

    quoteText.innerText =
      `"${content}"`;

    authorText.innerText =
      `- ${author}`;

   
    const tweetURL =
      `https://twitter.com/intent/tweet?text=${content} — ${author}`;

    tweetBtn.href = tweetURL;

  }

  catch(error){

    quoteText.innerText =
      "Failed to load quote.";

    authorText.innerText = "";

    console.error(error);

  }

};



newQuoteBtn.addEventListener(
  "click",
  getQuote
);



getQuote();
