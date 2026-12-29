const addEventButton = document.querySelector('#add-event-btn');
const eventForm = document.querySelector('#event-form');

function handleAddEvent() {
    eventForm.hidden = false;
}

addEventButton.addEventListener('click', handleAddEvent);

function handleSaveEvent(event) {
    event.preventDefault();
    const titleInput = document.querySelector('#event-title');
    const dateInput = document.querySelector('#event-date');

    const eventList = document.querySelector('#event-list');
    const listItem = document.createElement('li');
    listItem.textContent =titleInput.value + ' | ' + dateInput.value;
    eventList.appendChild(listItem);

    const emptyMessage = document.querySelector('#empty-message');
        emptyMessage.hidden = true;

    eventForm.reset();
    eventForm.hidden = true;
}

eventForm.addEventListener('submit', handleSaveEvent);
