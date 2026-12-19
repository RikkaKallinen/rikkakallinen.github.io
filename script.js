// script.js - portfolio interactivity

// --- wake up Playdex ---
// it's on a free host that sleeps when nobody visits, so ping it as soon as
// this page opens and it has a head start by the time someone clicks through
fetch('https://playdex-tracker.onrender.com', { mode: 'no-cors' }).catch(() => {});


// --- hackathon mock-up ---
// canned examples only: nothing here comes from the real tool
const examples = [
    {
        name: 'Game store orders',
        ask: 'Give me four orders from a game store, and make one of them a refund.',
        rows: [
            ['Order', 'Item', 'Total', 'Status'],
            ['1041', 'Wireless controller', '$59.99', 'Shipped'],
            ['1042', 'Puzzle game', '$19.99', 'Delivered'],
            ['1043', 'Headset', '$84.50', 'Refunded'],
            ['1044', 'Gift card', '$25.00', 'Delivered']
        ]
    },
    {
        name: 'Vet appointments',
        ask: 'I need four vet appointments, with one missing a phone number.',
        rows: [
            ['Pet', 'Type', 'Time', 'Phone'],
            ['Biscuit', 'Dog', '9:00 AM', '555-0112'],
            ['Moth', 'Cat', '9:30 AM', '555-0147'],
            ['Pickle', 'Lizard', '10:15 AM', '(empty)'],
            ['Juniper', 'Rabbit', '11:00 AM', '555-0163']
        ]
    },
    {
        name: 'Library loans',
        ask: 'Make four library loans where two are overdue.',
        rows: [
            ['Card', 'Book', 'Days left', 'Overdue'],
            ['L-207', 'Field Guide to Fossils', '6', 'No'],
            ['L-218', 'Learn to Solder', '-3', 'Yes'],
            ['L-224', 'The Night Garden', '12', 'No'],
            ['L-231', 'Bread for Beginners', '-9', 'Yes']
        ]
    }
];

const picks = document.getElementById('demoPicks');
const ask = document.getElementById('demoAsk');
const table = document.getElementById('demoTable');

function showExample(index) {
    const example = examples[index];
    ask.textContent = example.ask;

    table.replaceChildren(...example.rows.map((row, rowIndex) => {
        const tr = document.createElement('tr');
        row.forEach(text => {
            const cell = document.createElement(rowIndex === 0 ? 'th' : 'td');
            cell.textContent = text;
            tr.append(cell);
        });
        return tr;
    }));

    [...picks.children].forEach((button, i) => button.setAttribute('aria-pressed', i === index));
}

examples.forEach((example, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = example.name;
    button.addEventListener('click', () => showExample(index));
    picks.append(button);
});
showExample(0);


// --- Extinction ---
// the dinosaurs turn to face the pointer, picking one of 8 sprites by angle
// the same way PlayerController does it in the game
const directions = ['east', 'south-east', 'south', 'south-west', 'west', 'north-west', 'north', 'north-east'];
const dinos = document.querySelectorAll('img[data-dino]');

// load every direction up front so turning doesn't flicker
const sprites = {};
dinos.forEach(dino => {
    sprites[dino.dataset.dino] = directions.map(direction => {
        const image = new Image();
        image.src = `images/extinction/${dino.dataset.dino}/${direction}.png`;
        return image.src;
    });
});

function faceThePointer(event) {
    dinos.forEach(dino => {
        const box = dino.getBoundingClientRect();
        const x = event.clientX - (box.left + box.width / 2);
        const y = event.clientY - (box.top + box.height / 2);
        const slice = Math.round(Math.atan2(y, x) / (Math.PI / 4));
        const src = sprites[dino.dataset.dino][(slice + 8) % 8];
        if (dino.src !== src) dino.src = src;
    });
}
document.addEventListener('pointermove', faceThePointer);
document.addEventListener('pointerdown', faceThePointer);
