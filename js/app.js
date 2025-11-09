const cardsContainer = document.getElementById('cards-container');

const URL = 'https://rickandmortyapi.com/api/character';


function createCharacterCard(character) {
    const { name, status, species, location, image } = character;

    const card = document.createElement('div');
    card.classList.add('card');

    const img = document.createElement('img');
    img.src = image;
    img.alt = name;

    const cardContent = document.createElement('div');
    cardContent.classList.add('card-content');

    const characterName = document.createElement('h2');
    characterName.textContent = name;

    const statusContainer = document.createElement('div');
    statusContainer.classList.add('status');

    const statusIcon = document.createElement('span');
    statusIcon.classList.add('status-icon');
    
    statusIcon.classList.add(`status-${status.toLowerCase()}`); 

    const statusText = document.createElement('span');
    statusText.textContent = `${status} - ${species}`;

    statusContainer.appendChild(statusIcon);
    statusContainer.appendChild(statusText);

    const locationContainer = document.createElement('div');
    locationContainer.classList.add('card-info');

    const locationLabel = document.createElement('p');
    locationLabel.textContent = 'Última localização conhecida:';

    const locationName = document.createElement('span');
    locationName.textContent = location.name;

    locationContainer.appendChild(locationLabel);
    locationContainer.appendChild(locationName);

    cardContent.appendChild(characterName);
    cardContent.appendChild(statusContainer);
    cardContent.appendChild(locationContainer);

    card.appendChild(img);
    card.appendChild(cardContent);

    return card;
}

async function fetchAndDisplayCharacters() {
    try {
        const response = await fetch(URL);
        
        const data = await response.json();
        
        const characters = data.results;

        cardsContainer.innerHTML = '';

        characters.forEach(character => {
            const characterCard = createCharacterCard(character);
            
            cardsContainer.appendChild(characterCard);
        });

    } catch (error) {
        console.error('Erro ao buscar personagens:', error);
        cardsContainer.innerHTML = '<p>Não foi possível carregar os personagens.</p>';
    }
}

fetchAndDisplayCharacters();