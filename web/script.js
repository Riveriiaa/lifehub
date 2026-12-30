const addEventButton = document.querySelector('#add-event-btn');
const eventCancel  = document.querySelector('#event-cancel');
const eventForm = document.querySelector('#event-form');
const eventList = document.querySelector('#event-list');
const emptyMessage = document.querySelector('#empty-message');

let events = [];

function saveEvents() {
    localStorage.setItem('events', JSON.stringify(events));
}

function loadEvents() {
    const saved = localStorage.getItem('events');
    if (saved) {
        events = JSON.parse(saved);
        renderEvents();
    }
}

function deleteEvent(id) {
    events = events.filter(item => item.id !== id);
    saveEvents();
    renderEvents();
}

function renderEvents() {
    // listan tyhjennys
    eventList.innerHTML = '';

    for (const item of events) {
        const listItem = document.createElement('li');
        listItem.textContent = item.title + ' | ' + item.date;
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Poista';
        deleteBtn.addEventListener('click', () => deleteEvent(item.id));
        listItem.appendChild(deleteBtn);
        eventList.appendChild(listItem);
    }

    if (events.length > 0) {
        emptyMessage.hidden = true;
    } else {
        emptyMessage.hidden = false;
    }
}

function handleAddEvent() {
    eventForm.hidden = false;
}

function handleCancelEvent(){
   eventForm.reset();
   eventForm.hidden = true;
}
addEventButton.addEventListener('click', handleAddEvent);
eventCancel.addEventListener('click', handleCancelEvent);

function handleSaveEvent(event) {
    event.preventDefault();
    const titleInput = document.querySelector('#event-title');
    const dateInput = document.querySelector('#event-date');

    const cleanTitle = titleInput.value.trim()
    if (cleanTitle === '' || dateInput.value=== ''){
    return;
    }

    const newEvent = {
        id: Date.now(),
        title: cleanTitle,
        date: dateInput.value
    };

    events.push(newEvent);
    events.sort((a, b) => a.date.localeCompare(b.date));
    saveEvents()
    renderEvents();

    eventForm.reset();
    eventForm.hidden = true;
}

eventForm.addEventListener('submit', handleSaveEvent);
loadEvents()
