const inputValue = document.querySelector('.input-element');
const proceedButton = document.querySelector('button');

async function getData(word) {
    if (!word.trim()) return;

    const URL = `https://freedictionaryapi.com/api/v1/entries/en/${word}?translations=true`;
    const response = await fetch(URL);
    const data = await response.json();
    console.log(data);
    document.querySelector('.result').innerHTML = `${data.entries[0].senses[0].definition}`
    document.querySelector('.synonyms').innerHTML = `${data.entries[0].synonyms[0] ? data.entries[0].synonyms[0] : `` }  ${data.entries[0].synonyms[1] ? data.entries[0].synonyms[1] : ``} ${data.entries[0].synonyms[2] ? data.entries[0].synonyms[2] : `` }`
}

proceedButton.addEventListener('click', () => {
    getData(inputValue.value);
    movie()
});
async function  movie() {
    const promise = await fetch('https://api.tvmaze.com/shows')
    const data = await promise.json()
    console.log(data)
}
