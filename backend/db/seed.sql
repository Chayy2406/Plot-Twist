INSERT INTO "User" (Username, Email, Password) VALUES
('jake757', 'jake757@gmail.com', '$2b$10$aAVPjXEoQlLgJA16XHOswOhG860NBZZ6TnTUJyIe24K8hJC/OdCku'),
('jenny123', 'jenny123@gmail.com', '$2b$10$aAVPjXEoQlLgJA16XHOswOhG860NBZZ6TnTUJyIe24K8hJC/OdCku'),
('steve2010', 'steve2010@gmail.com', '$2b$10$aAVPjXEoQlLgJA16XHOswOhG860NBZZ6TnTUJyIe24K8hJC/OdCku'),
('filmfanatic23', 'filmfan23@gmail.com', '$2b$10$aAVPjXEoQlLgJA16XHOswOhG860NBZZ6TnTUJyIe24K8hJC/OdCku'),
('oscar09', 'oscar09@gmail.com', '$2b$10$aAVPjXEoQlLgJA16XHOswOhG860NBZZ6TnTUJyIe24K8hJC/OdCku'),
('nolan2004', 'nolan04@gmail.com', '$2b$10$aAVPjXEoQlLgJA16XHOswOhG860NBZZ6TnTUJyIe24K8hJC/OdCku'),
('sarah8989', 'sarah8989@gmail.com', '$2b$10$aAVPjXEoQlLgJA16XHOswOhG860NBZZ6TnTUJyIe24K8hJC/OdCku'),
('triviatroll67', 'troll67@gmail.com', '$2b$10$aAVPjXEoQlLgJA16XHOswOhG860NBZZ6TnTUJyIe24K8hJC/OdCku');

INSERT INTO Movie (Title, ReleaseYear, Director, Rating, Budget, Genre) VALUES
('Inception', 2010, 'Christopher Nolan', 8.8, 160000000.00, 'Sci-Fi'),
('Pulp Fiction', 1994, 'Quentin Tarantino', 8.9, 8000000.00, 'Crime'),
('The Dark Knight', 2008, 'Christopher Nolan', 9.0, 185000000.00, 'Action'),
('Parasite', 2019, 'Bong Joon Ho', 8.6, 15500000.00, 'Thriller'),
('Interstellar', 2014, 'Christopher Nolan', 8.6, 165000000.00, 'Sci-Fi'),
('Forrest Gump', 1994, 'Robert Zemeckis', 8.8, 55000000.00, 'Drama'),
('The Matrix', 1999, 'Lana Wachowski, Lilly Wachowski', 8.7, 63000000.00, 'Sci-Fi'),
('Goodfellas', 1990, 'Martin Scorsese', 8.7, 25000000.00, 'Crime'),
('Django Unchained', 2012, 'Quentin Tarantino', 8.4, 100000000.00, 'Western'),
('Gladiator', 2000, 'Ridley Scott', 8.5, 103000000.00, 'Action'),
('The Departed', 2006, 'Martin Scorsese', 8.5, 90000000.00, 'Crime'),
('Oppenheimer', 2023, 'Christopher Nolan', 8.6, 100000000.00, 'Biography'),
('Shawshank Redemption', 1994, 'Frank Darabont', 9.3, 25000000.00, 'Drama'),
('The Godfather', 1972, 'Francis Ford Coppola', 9.2, 6000000.00, 'Crime'),
('Fight Club', 1999, 'David Fincher', 8.8, 63000000.00, 'Drama'),
('The Prestige', 2006, 'Christopher Nolan', 8.5, 40000000.00, 'Mystery'),
('Se7en', 1995, 'David Fincher', 8.6, 33000000.00, 'Thriller'),
('The Shining', 1980, 'Stanley Kubrick', 8.4, 19000000.00, 'Horror'),
('Blade Runner 2049', 2017, 'Denis Villeneuve', 8.0, 150000000.00, 'Sci-Fi'),
('Dunkirk', 2017, 'Christopher Nolan', 7.8, 100000000.00, 'War'),
('The Social Network', 2010, 'David Fincher', 7.8, 40000000.00, 'Biography'),
('Memento', 2000, 'Christopher Nolan', 8.4, 9000000.00, 'Thriller'),
('Joker', 2019, 'Todd Phillips', 8.4, 55000000.00, 'Drama'),
('Avengers Endgame', 2019, 'Anthony Russo, Joe Russo', 8.4, 356000000.00, 'Action'),
('Whiplash', 2014, 'Damien Chazelle', 8.5, 3300000.00, 'Drama'),
('La La Land', 2016, 'Damien Chazelle', 8.0, 30000000.00, 'Musical'),
('The Grand Budapest Hotel', 2014, 'Wes Anderson', 8.1, 25000000.00, 'Comedy');

INSERT INTO Actor (Name) VALUES
('Leonardo DiCaprio'),
('John Travolta'),
('Christian Bale'),
('Song Kang-ho'),
('Matthew McConaughey'),
('Tom Hanks'),
('Keanu Reeves'),
('Cillian Murphy'),
('Uma Thurman'),
('Anne Hathaway'),
('Marion Cotillard'),
('Elliot Page'),
('Florence Pugh'),
('Carrie-Anne Moss'),
('Cho Yeo-jeong'),
('Emily Blunt'),
('Morgan Freeman'),
('Tim Robbins'),
('Marlon Brando'),
('Al Pacino'),
('Brad Pitt'),
('Edward Norton'),
('Hugh Jackman'),
('Scarlett Johansson'),
('Jesse Eisenberg'),
('Andrew Garfield'),
('Jack Nicholson'),
('Ryan Gosling'),
('Harrison Ford'),
('Joaquin Phoenix'),
('Robert Downey Jr.'),
('Chris Evans'),
('Mark Ruffalo'),
('J.K. Simmons'),
('Miles Teller'),
('Emma Stone'),
('Ralph Fiennes'),
('Tony Revolori');

INSERT INTO MovieCast (MovieID, ActorID, CharName) VALUES
(1, 1, 'Cobb'),
(1, 11, 'Mal'),
(1, 12, 'Ariadne'),
(2, 2, 'Vincent Vega'),
(2, 9, 'Mia Wallace'),
(3, 3, 'Bruce Wayne'),
(4, 4, 'Kim Ki-taek'),
(4, 15, 'Mrs. Park'),
(5, 5, 'Cooper'),
(5, 10, 'Brand'),
(6, 6, 'Forrest Gump'),
(7, 7, 'Neo'),
(7, 14, 'Trinity'),
(9, 1, 'Calvin Candie'),
(12, 8, 'J. Robert Oppenheimer'),
(12, 13, 'Jean Tatlock'),
(12, 16, 'Kitty Oppenheimer'),
(13, 17, 'Andy Dufresne'),
(13, 18, 'Ellis Boyd Redding'),
(14, 19, 'Vito Corleone'),
(14, 20, 'Michael Corleone'),
(15, 21, 'Tyler Durden'),
(15, 22, 'Narrator'),
(16, 23, 'Robert Angier'),
(16, 3, 'Alfred Borden'),
(17, 21, 'Detective David Mills'),
(17, 17, 'Detective William Somerset'),
(18, 27, 'Jack Torrance'),
(19, 28, 'Officer K'),
(19, 29, 'Rick Deckard'),
(21, 25, 'Mark Zuckerberg'),
(21, 26, 'Eduardo Saverin'),
(23, 30, 'Arthur Fleck'),
(24, 31, 'Tony Stark'),
(24, 32, 'Steve Rogers'),
(24, 33, 'Bruce Banner'),
(25, 34, 'Terence Fletcher'),
(25, 35, 'Andrew Neiman'),
(26, 28, 'Sebastian'),
(26, 36, 'Mia'),
(27, 37, 'Monsieur Gustave'),
(27, 38, 'Zero Moustafa');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(1, 'Who directed Inception?', 'Medium', 'Christopher Nolan', 'Steven Spielberg', 'James Cameron', 'Quentin Tarantino'),
(1, 'What is the rating of Inception?', 'Hard', '8.8', '8.5', '9.0', '8.2'),
(1, 'Who played Cobb in Inception?', 'Easy', 'Leonardo DiCaprio', 'Matt Damon', 'Brad Pitt', 'Tom Cruise');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(2, 'Who directed Pulp Fiction?', 'Medium', 'Quentin Tarantino', 'Martin Scorsese', 'Steven Spielberg', 'Francis Ford Coppola'),
(2, 'What year was Pulp Fiction released?', 'Easy', '1994', '1995', '1993', '1996'),
(2, 'What was the budget of Pulp Fiction?', 'Hard', '$8 million', '$100 million', '$50 million', '$25 million');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(3, 'What year was The Dark Knight released?', 'Easy', '2008', '2009', '2007', '2010'),
(3, 'Who played Bruce Wayne in The Dark Knight?', 'Medium', 'Christian Bale', 'Robert Pattinson', 'Ben Affleck', 'George Clooney'),
(3, 'Who directed The Dark Knight?', 'Easy', 'Christopher Nolan', 'Tim Burton', 'Zack Snyder', 'Matt Reeves');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(4, 'Who directed Parasite?', 'Medium', 'Bong Joon Ho', 'Park Chan-wook', 'Kim Jee-woon', 'Lee Chang-dong'),
(4, 'What genre is Parasite?', 'Easy', 'Thriller', 'Horror', 'Comedy', 'Action'),
(4, 'What was the budget of Parasite (in millions)?', 'Hard', '$15.5 million', '$30 million', '$5 million', '$50 million');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(5, 'Which Christopher Nolan movie features space exploration?', 'Easy', 'Interstellar', 'The Martian', 'Gravity', 'Ad Astra'),
(5, 'Who played Cooper in Interstellar?', 'Medium', 'Matthew McConaughey', 'Matt Damon', 'George Clooney', 'Brad Pitt'),
(5, 'What year was Interstellar released?', 'Easy', '2014', '2013', '2015', '2016');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(6, 'Who played Forrest Gump?', 'Easy', 'Tom Hanks', 'Tom Cruise', 'Tom Hardy', 'Robin Wright'),
(6, 'Who directed Forrest Gump?', 'Medium', 'Robert Zemeckis', 'Steven Spielberg', 'Ron Howard', 'Frank Darabont'),
(6, 'What genre is Forrest Gump?', 'Easy', 'Drama', 'Comedy', 'Action', 'Thriller');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(7, 'What year was The Matrix released?', 'Easy', '1999', '2000', '1998', '2001'),
(7, 'Who played Neo in The Matrix?', 'Medium', 'Keanu Reeves', 'Laurence Fishburne', 'Hugo Weaving', 'Carrie-Anne Moss'),
(7, 'What was the budget of The Matrix?', 'Hard', '$63 million', '$40 million', '$80 million', '$120 million');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(8, 'Who directed Goodfellas?', 'Medium', 'Martin Scorsese', 'Francis Ford Coppola', 'Brian De Palma', 'Michael Mann'),
(8, 'What genre is Goodfellas?', 'Easy', 'Crime', 'Thriller', 'Action', 'Drama'),
(8, 'What year was Goodfellas released?', 'Easy', '1990', '1989', '1991', '1992');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(9, 'Who directed Django Unchained?', 'Easy', 'Quentin Tarantino', 'Robert Rodriguez', 'Martin Scorsese', 'Ridley Scott'),
(9, 'What genre is Django Unchained?', 'Medium', 'Western', 'Action', 'Drama', 'Thriller'),
(9, 'What year was Django Unchained released?', 'Easy', '2012', '2011', '2013', '2014');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(10, 'Who directed Gladiator?', 'Medium', 'Ridley Scott', 'Michael Mann', 'Tony Scott', 'Peter Jackson'),
(10, 'What year was Gladiator released?', 'Easy', '2000', '1999', '2001', '2002'),
(10, 'What was the budget of Gladiator?', 'Hard', '$103 million', '$150 million', '$80 million', '$120 million');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(11, 'Who directed The Departed?', 'Medium', 'Martin Scorsese', 'Christopher Nolan', 'Michael Mann', 'Ridley Scott'),
(11, 'What genre is The Departed?', 'Easy', 'Crime', 'Thriller', 'Action', 'Drama'),
(11, 'What year was The Departed released?', 'Easy', '2006', '2005', '2007', '2008');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(12, 'What year was Oppenheimer released?', 'Easy', '2023', '2022', '2024', '2021'),
(12, 'Who played J. Robert Oppenheimer?', 'Medium', 'Cillian Murphy', 'Robert Downey Jr.', 'Matt Damon', 'Benedict Cumberbatch'),
(12, 'Who directed Oppenheimer?', 'Easy', 'Christopher Nolan', 'Denis Villeneuve', 'Steven Spielberg', 'Ridley Scott');

INSERT INTO Question (MovieID, QuestionText, Difficulty, CorrectAnswer, WrongAnswer1, WrongAnswer2, WrongAnswer3) VALUES
(13, 'Who directed Shawshank Redemption?', 'Medium', 'Frank Darabont', 'Steven Spielberg', 'Martin Scorsese', 'Clint Eastwood'),
(13, 'What is the rating of Shawshank Redemption?', 'Hard', '9.3', '9.0', '9.1', '8.9'),
(14, 'Who directed The Godfather?', 'Easy', 'Francis Ford Coppola', 'Martin Scorsese', 'Steven Spielberg', 'Brian De Palma'),
(14, 'What year was The Godfather released?', 'Medium', '1972', '1970', '1974', '1975'),
(15, 'Who directed Fight Club?', 'Medium', 'David Fincher', 'Quentin Tarantino', 'Christopher Nolan', 'Martin Scorsese'),
(15, 'Who played Tyler Durden in Fight Club?', 'Easy', 'Brad Pitt', 'Edward Norton', 'Matt Damon', 'Leonardo DiCaprio'),
(16, 'Who directed The Prestige?', 'Easy', 'Christopher Nolan', 'David Fincher', 'Denis Villeneuve', 'Ridley Scott'),
(17, 'Who directed Se7en?', 'Medium', 'David Fincher', 'Christopher Nolan', 'Quentin Tarantino', 'Michael Mann'),
(18, 'Who directed The Shining?', 'Medium', 'Stanley Kubrick', 'Alfred Hitchcock', 'Steven Spielberg', 'Martin Scorsese'),
(19, 'Who directed Blade Runner 2049?', 'Medium', 'Denis Villeneuve', 'Ridley Scott', 'Christopher Nolan', 'Duncan Jones'),
(20, 'What year was Dunkirk released?', 'Easy', '2017', '2016', '2018', '2015'),
(21, 'Who played Mark Zuckerberg in The Social Network?', 'Easy', 'Jesse Eisenberg', 'Andrew Garfield', 'Justin Timberlake', 'Armie Hammer'),
(22, 'Who directed Memento?', 'Easy', 'Christopher Nolan', 'David Fincher', 'Denis Villeneuve', 'Darren Aronofsky'),
(23, 'Who played Arthur Fleck in Joker?', 'Easy', 'Joaquin Phoenix', 'Heath Ledger', 'Jared Leto', 'Jack Nicholson'),
(23, 'What year was Joker released?', 'Easy', '2019', '2018', '2020', '2017'),
(24, 'What was the budget of Avengers Endgame?', 'Hard', '$356 million', '$200 million', '$300 million', '$400 million'),
(25, 'Who directed Whiplash?', 'Medium', 'Damien Chazelle', 'Christopher Nolan', 'Quentin Tarantino', 'David Fincher'),
(26, 'Who directed La La Land?', 'Easy', 'Damien Chazelle', 'Wes Anderson', 'Richard Linklater', 'Edgar Wright'),
(27, 'Who directed The Grand Budapest Hotel?', 'Medium', 'Wes Anderson', 'Quentin Tarantino', 'Edgar Wright', 'Richard Linklater');
