// app.js

// Sample data to represent competition entries
const competitions = [
    { id: 1, name: "Competition A", date: "2026-04-14", participants: 20 },
    { id: 2, name: "Competition B", date: "2026-04-15", participants: 15 },
    { id: 3, name: "Competition C", date: "2026-04-16", participants: 30 },
];

// Function to render competition data
function renderCompetitions() {
    const competitionList = document.getElementById('competition-list');
    competitionList.innerHTML = ""; // Clear existing content

    competitions.forEach(comp => {
        const compElement = document.createElement('div');
        compElement.innerHTML = `Name: ${comp.name}, Date: ${comp.date}, Participants: ${comp.participants}`;
        competitionList.appendChild(compElement);
    });
}

// Function to handle adding a new competition
function addCompetition(name, date, participants) {
    const newComp = { id: competitions.length + 1, name, date, participants };
    competitions.push(newComp);
    renderCompetitions();
}

// Initial rendering
document.addEventListener('DOMContentLoaded', () => {
    renderCompetitions();

    document.getElementById('add-competition-btn').addEventListener('click', () => {
        const name = document.getElementById('competition-name').value;
        const date = document.getElementById('competition-date').value;
        const participants = parseInt(document.getElementById('competition-participants').value, 10);

        if (name && date && !isNaN(participants)) {
            addCompetition(name, date, participants);
        }
    });
});
