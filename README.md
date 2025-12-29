# Joke Generator App

A simple React application that fetches random programming jokes from the [JokeAPI](https://v2.jokeapi.dev/) and displays them. Users can generate a new joke by clicking a button.

---

## Demo

![Joke Generator Demo](https://files.codingninjas.in/joke-generatror-31178.gif)

---

## Features

- Fetches random programming jokes from an API.
- Displays "Loading..." while fetching data.
- Displays an error message if something goes wrong.
- "New Joke" button fetches a new joke on demand.
- Built using **React Hooks** and a **custom `useFetch` hook**.

---

## Technologies Used

- React
- JavaScript (ES6)
- HTML / CSS
- Custom React Hooks
- [JokeAPI](https://v2.jokeapi.dev/)

---

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/joke-generator.git
Navigate to the project folder:

bash
Copy code
cd joke-generator
Install dependencies:

bash
Copy code
npm install
Start the development server:

bash
Copy code
npm start
Open http://localhost:3000 to view the app in your browser.

Usage
On loading, a random programming joke will appear.

Click the New Joke button to fetch another joke.

If the API call fails, an error message will be displayed.

File Structure
pgsql
Copy code
joke-generator/
├── src/
│   ├── App.js
│   ├── useFetch.js
│   ├── styles.css
│   └── index.js
├── public/
│   └── index.html
├── package.json
└── README.md
