export const mockQuestions = [
  { id: 1, difficulty: "Easy", question: "Who directed Inception?", correctAnswer: "Christopher Nolan", options: ["Christopher Nolan", "Steven Spielberg", "James Cameron", "Quentin Tarantino"] },
  { id: 2, difficulty: "Medium", question: "What year was Pulp Fiction released?", correctAnswer: "1994", options: ["1992", "1994", "1996", "1998"] },
  { id: 3, difficulty: "Hard", question: "What was Pulp Fiction's budget?", correctAnswer: "$8 million", options: ["$8 million", "$25 million", "$50 million", "$100 million"] },
  { id: 4, difficulty: "Easy", question: "Who played Bruce Wayne in The Dark Knight?", correctAnswer: "Christian Bale", options: ["Christian Bale", "Robert Pattinson", "Ben Affleck", "George Clooney"] },
  { id: 5, difficulty: "Medium", question: "Which movie won Best Picture in 2020?", correctAnswer: "Parasite", options: ["1917", "Joker", "Parasite", "Once Upon a Time in Hollywood"] },
  { id: 6, difficulty: "Easy", question: "Who starred as Cooper in Interstellar?", correctAnswer: "Matthew McConaughey", options: ["Matt Damon", "Matthew McConaughey", "Leonardo DiCaprio", "Brad Pitt"] },
  { id: 7, difficulty: "Medium", question: "What is Forrest Gump's famous line?", correctAnswer: "Life is like a box of chocolates", options: ["Mama always said...", "Life is like a box of chocolates", "Run, Forrest, run!", "That's all I have to say about that"] },
  { id: 8, difficulty: "Hard", question: "How much did The Matrix cost to make?", correctAnswer: "$63 million", options: ["$40 million", "$63 million", "$80 million", "$120 million"] },
  { id: 9, difficulty: "Easy", question: "Who directed Django Unchained?", correctAnswer: "Quentin Tarantino", options: ["Martin Scorsese", "Christopher Nolan", "Quentin Tarantino", "Ridley Scott"] },
  { id: 10, difficulty: "Medium", question: "What is the highest-grossing Christopher Nolan movie?", correctAnswer: "The Dark Knight", options: ["Inception", "The Dark Knight", "Oppenheimer", "Interstellar"] },
  { id: 11, difficulty: "Hard", question: "Which actor played J. Robert Oppenheimer?", correctAnswer: "Cillian Murphy", options: ["Robert Downey Jr.", "Cillian Murphy", "Matt Damon", "Gary Oldman"] },
  { id: 12, difficulty: "Easy", question: "What year was Gladiator released?", correctAnswer: "2000", options: ["1998", "2000", "2002", "2004"] },
  { id: 13, difficulty: "Medium", question: "Who played the lead in Goodfellas?", correctAnswer: "Ray Liotta", options: ["Robert De Niro", "Joe Pesci", "Ray Liotta", "Al Pacino"] },
  { id: 14, difficulty: "Hard", question: "What was Parasite's budget?", correctAnswer: "$15.5 million", options: ["$5 million", "$15.5 million", "$30 million", "$50 million"] },
  { id: 15, difficulty: "Easy", question: "Which movie has Keanu Reeves saying 'Whoa'?", correctAnswer: "The Matrix", options: ["Speed", "John Wick", "The Matrix", "Point Break"] }
];

export const getRandomQuestions = () => {
  return mockQuestions.sort(() => 0.5 - Math.random()).slice(0, 15);
};
