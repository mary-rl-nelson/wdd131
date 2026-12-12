const prompts = [
    {
        genre: "adventure",
        prompt: "You inherit a compass that doesn't point north. Instead, it points toward something you have lost.",
        author: "The Story Seed"
    },

    {
        genre: "adventure",
        prompt: "A mysterious island appears on every map but disappears whenever someone tries to reach it.",
        author: "The Story Seed"
    },

    {
        genre: "adventure",
        prompt: "While exploring an abandoned city, you discover a recently lit lantern and a note asking you to follow the river.",
        author: "The Story Seed"
    },

    {
        genre: "contemporary",
        prompt: "Two strangers accidentally exchange notebooks at a coffee shop and begin leaving messages for each other.",
        author: "The Story Seed"
    },

    {
        genre: "contemporary",
        prompt: "After years away, you return to your hometown and discover that your childhood treehouse is still standing, with something new inside.",
        author: "The Story Seed"
    },

    {
        genre: "contemporary",
        prompt: "A group of neighbors who have never spoken to each other become unlikely friends during a week-long power outage.",
        author: "The Story Seed"
    },


    {
        genre: "dystopian",
        prompt: "In a society where emotions are assigned each morning, you wake up feeling something that wasn't on your schedule.",
        author: "The Story Seed"
    },

    {
        genre: "dystopian",
        prompt: "Every citizen is given a book containing their future. On your eighteenth birthday, you receive a book filled with blank pages.",
        author: "The Story Seed"
    },

    {
        genre: "dystopian",
        prompt: "In a world where nature exists only in museums, you discover a flower growing through a crack in the pavement.",
        author: "The Story Seed"
    },

    {
        genre: "fantasy",
        prompt: "A young writer discovers that every story they write becomes real.",
        author: "The Story Seed"
    },

    {
        genre: "fantasy",
        prompt: "Deep within an enchanted forest grows a tree whose leaves contain memories that people have forgotten.",
        author: "The Story Seed"
    },

    {
        genre: "fantasy",
        prompt: "You are apprenticed to a mapmaker whose maps reveal places that do not exist yet.",
        author: "The Story Seed"
    },

    {
        genre: "historical-fiction",
        prompt: "During the Great Depression, a traveling librarian discovers a handwritten message tucked inside a donated book.",
        author: "The Story Seed"
    },

    {
        genre: "historical-fiction",
        prompt: "A young apprentice working in a Renaissance printing shop discovers a manuscript that someone powerful wants destroyed.",
        author: "The Story Seed"
    },

    {
        genre: "historical-fiction",
        prompt: "In the early days of the railroad, two siblings set out across the country carrying a family secret and a letter with no address.",
        author: "The Story Seed"
    },

    {
        genre: "horror",
        prompt: "Every night, a new photograph appears in your family album, showing you asleep in your bedroom.",
        author: "The Story Seed"
    },

    {
        genre: "horror",
        prompt: "The residents of a small town have one rule: never answer a knock at the door if you can hear your own voice outside.",
        author: "The Story Seed"
    },

    {
        genre: "horror",
        prompt: "You move into an old house and discover that the shadows in one room continue moving after the lights are turned off.",
        author: "The Story Seed"
    },

    {
        genre: "mystery",
        prompt: "A letter arrives inviting you to solve a disappearance that won't happen until tomorrow.",
        author: "The Story Seed"
    },

    {
        genre: "mystery",
        prompt: "A librarian notices that someone has been returning books with carefully underlined words that form a secret message.",
        author: "The Story Seed"
    },

    {
        genre: "mystery",
        prompt: "An entire village remembers a missing person, but no photographs or official records prove that they ever existed.",
        author: "The Story Seed"
    },

    {
        genre: "paranormal",
        prompt: "You begin receiving letters from a ghost who insists that you are haunting their house.",
        author: "The Story Seed"
    },

    {
        genre: "paranormal",
        prompt: "An antique mirror shows reflections of people who once stood before it, and one of them begins trying to communicate with you.",
        author: "The Story Seed"
    },

    {
        genre: "paranormal",
        prompt: "A spirit follows you home from an estate sale, determined to help you find something its former owner hid.",
        author: "The Story Seed"
    },

    {
        genre: "romance",
        prompt: "Two rival bookstore owners are forced to work together to save their town's annual literary festival.",
        author: "The Story Seed"
    },

    {
        genre: "romance",
        prompt: "You discover a collection of unsent love letters in a secondhand book, only to realize the person who wrote them lives next door.",
        author: "The Story Seed"
    },

    {
        genre: "romance",
        prompt: "Two childhood friends reunite years later to fulfill a bucket list they wrote together when they were twelve.",
        author: "The Story Seed"
    },

    {
        genre: "sci-fi",
        prompt: "An astronaut receives a radio transmission from Earth dated two hundred years in the future.",
        author: "The Story Seed"
    },

    {
        genre: "sci-fi",
        prompt: "A robot designed to preserve human history begins creating memories of its own.",
        author: "The Story Seed"
    },

    {
        genre: "sci-fi",
        prompt: "On a planet where scientists have learned to grow buildings from seeds, an abandoned house suddenly begins growing again.",
        author: "The Story Seed"
    }

]; 

/* VARIABLES*/

let promptCard = document.querySelector('.prompt-container');
let generateButton = document.querySelector('#generate-prompt');
let genreSelect = document.querySelector('#genre-select');

let promptForm = document.querySelector('.promptForm');
let output = document.querySelector('#output');

const menuBtn = document.querySelector('.menu-btn');
const navigation = document.querySelector('nav');

let savedPrompts = [];


/* EVENT LISTENERS */

if (generateButton) {
    generateButton.addEventListener('click', generate);
}

if (promptForm) {
    promptForm.addEventListener('submit', plantSeed);
}

menuBtn.addEventListener('click', toggleMenu);


/* HAMBURGER MENU */

function toggleMenu() {
    navigation.classList.toggle('hide');
}


/* GENERATE PROMPT */

function generate() {
    let promptQuery = genreSelect.value;
    promptCard.innerHTML = "";
    if (promptQuery === 'all') {

        prompts.forEach(function(prompt) {
            renderPrompt(prompt);
        });

    } else if (promptQuery === 'surprise' || promptQuery === '') {
        let randomNum = Math.floor(Math.random() * prompts.length);
        renderPrompt(prompts[randomNum]);

    } else {
        let filteredPrompts = prompts.filter(function(prompt) {
            return prompt.genre === promptQuery;});
        filteredPrompts.forEach(function(prompt) {
            renderPrompt(prompt);
        });
    }
}

/* THIS IS TO MAKE SURE, NOTHING THAT IS ENTERED IS INTERPRETED AS HTML: Ai helped me learn the importance of this and 
helped me learn how to write it. */
function safeText(text) {
    let span = document.createElement('span');
    span.textContent = text;
    return span.innerHTML;
}


/* PROMPT TEMPLATE */

function promptTemplate(prompt) {
    return `<article class="prompt-card">
                <p class="genre-tag"> ${safeText(prompt.genre)}</p>
                <h3>Your Story Prompt:</h3>
                <p class="prompt-text">${safeText(prompt.prompt)}</p>
                <p class="prompt-author">Planted by: ${safeText(prompt.author)}</p>
                <button class="copy-prompt" type="button">Copy Prompt</button>
            </article>`;
}


function renderPrompt(prompt) {
    let html = promptTemplate(prompt);
    promptCard.insertAdjacentHTML('beforeend', html);
    let copyButton = promptCard.lastElementChild.querySelector('.copy-prompt');
    copyButton.addEventListener('click', copy);
}


/* COPY PROMPT: Ai helped me to learn how to copy prompt. */

async function copy(event) {

    let copyButton = event.currentTarget;

    let card = copyButton.closest('.prompt-card');

    let promptText = card.querySelector('.prompt-text').textContent.trim();

    try {
        await navigator.clipboard.writeText(promptText);

        copyButton.textContent = 'Copied!';

        setTimeout(function() {
            copyButton.textContent = 'Copy Prompt';
        }, 2000);

    } catch (error) {
        copyButton.textContent = 'Unable to Copy';
    }
}


/* PLANT A SEED FORM */

function plantSeed(event) {
    event.preventDefault();

    let author = document.querySelector('#author').value.trim();
    let genre = genreSelect.value;
    let promptEntry = document.querySelector('#promptEntry').value.trim();

    if (genre === '' || genre === 'all' || promptEntry === '') {

        output.textContent = 'Please select a genre and enter a prompt.';
        return;
    }

    if (author === '') {
        author = 'Anonymous';
    }

    let newPrompt = {
        genre: genre,
        prompt: promptEntry,
        author: author
    };

    prompts.push(newPrompt);
    savedPrompts.push(newPrompt);

    if (savePrompts()) {
        output.innerHTML = `
            <img src="images/seed-favicon.png" alt="">
            <h3>Your story seed has been planted!</h3>
            <p>Thank you for sharing your imagination.</p>
        `;
        /* This is prompt confirmation*/
        promptForm.reset();
    } else {
        output.textContent = 'Your prompt could not be saved to your browser.';
    }
}


/* SAVING TO LOCAL STORAGE: Ai helped me learn how to save to local storage.*/

function savePrompts() {
    try {
        localStorage.setItem(
            'storySeedPrompts',
            JSON.stringify(savedPrompts)
        );

        return true;

    } catch (error) {
        return false;
    }
}

function loadPrompts() {
    try {
        let storedPrompts = localStorage.getItem('storySeedPrompts');

        if (storedPrompts) {
            savedPrompts = JSON.parse(storedPrompts);

            if (Array.isArray(savedPrompts)) {
                savedPrompts.forEach(function(prompt) {
                    prompts.push(prompt);
                });
            } else {
                savedPrompts = [];
            }
        }
    } catch (error) {
        savedPrompts = [];
    }
}

function init() {

    loadPrompts();

    if (promptCard) {
        promptCard.innerHTML = "";
        let randomNum = Math.floor(Math.random() * prompts.length);
        renderPrompt(prompts[randomNum]);
    }
}

init();