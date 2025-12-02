DROP TABLE IF EXISTS Answer CASCADE;
DROP TABLE IF EXISTS Question CASCADE;
DROP TABLE IF EXISTS Quiz CASCADE;
DROP TABLE IF EXISTS MovieCast CASCADE;
DROP TABLE IF EXISTS Actor CASCADE;
DROP TABLE IF EXISTS Movie CASCADE;
DROP TABLE IF EXISTS "User" CASCADE;
DROP TYPE IF EXISTS DifficultyLevel;

CREATE TYPE DifficultyLevel AS ENUM('Easy', 'Medium', 'Hard');

CREATE TABLE "User" (
    UserID SERIAL PRIMARY KEY,
    Username VARCHAR(50) NOT NULL UNIQUE,
    Email VARCHAR(255) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL,
    TotalPoints INT DEFAULT 0 CHECK(TotalPoints >= 0),
    QuizzesCompleted INT DEFAULT 0 CHECK(QuizzesCompleted >= 0),
    HighestScore INT DEFAULT 0,
    LongestStreak INT DEFAULT 0,
    Accuracy NUMERIC(5,2) DEFAULT 0.00,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Movie (
    MovieID SERIAL PRIMARY KEY,
    Title VARCHAR(255) NOT NULL,
    ReleaseYear INT NOT NULL CHECK(ReleaseYear BETWEEN 1950 AND EXTRACT(YEAR FROM CURRENT_DATE)),
    Director VARCHAR(255) NOT NULL,
    Rating NUMERIC(3,1) CHECK(Rating >= 0 AND Rating <= 10),
    Budget NUMERIC(15,2) NOT NULL,
    Genre VARCHAR(100) NOT NULL
);

CREATE TABLE Actor (
    ActorID SERIAL PRIMARY KEY,
    Name VARCHAR(255) NOT NULL
);

CREATE TABLE MovieCast (
    MovieID INT NOT NULL,
    ActorID INT NOT NULL,
    CharName VARCHAR(255),
    PRIMARY KEY(MovieID, ActorID),
    FOREIGN KEY(MovieID) REFERENCES Movie(MovieID) ON DELETE CASCADE,
    FOREIGN KEY(ActorID) REFERENCES Actor(ActorID) ON DELETE CASCADE
);

CREATE TABLE Quiz (
    QuizSessionID SERIAL PRIMARY KEY,
    UserID INT NOT NULL,
    StartTime TIMESTAMP NOT NULL,
    EndTime TIMESTAMP,
    TotalQuestions INT NOT NULL CHECK(TotalQuestions > 0),
    Score INT DEFAULT 0 CHECK(Score >= 0),
    CurrentStreak INT DEFAULT 0,
    FOREIGN KEY(UserID) REFERENCES "User"(UserID) ON DELETE CASCADE
);

CREATE TABLE Question (
    QuestionID SERIAL PRIMARY KEY,
    MovieID INT NOT NULL,
    QuestionText TEXT NOT NULL,
    Difficulty DifficultyLevel NOT NULL,
    CorrectAnswer TEXT NOT NULL,
    WrongAnswer1 TEXT NOT NULL,
    WrongAnswer2 TEXT NOT NULL,
    WrongAnswer3 TEXT NOT NULL,
    FOREIGN KEY(MovieID) REFERENCES Movie(MovieID) ON DELETE CASCADE
);

CREATE TABLE Answer (
    AnswerID SERIAL PRIMARY KEY,
    QuizSessionID INT NOT NULL,
    QuestionID INT NOT NULL,
    UserAnswer TEXT NOT NULL,
    IsCorrect BOOLEAN NOT NULL,
    PointsScored INT DEFAULT 0 CHECK(PointsScored >= 0),
    AnsweredAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(QuizSessionID) REFERENCES Quiz(QuizSessionID) ON DELETE CASCADE,
    FOREIGN KEY(QuestionID) REFERENCES Question(QuestionID) ON DELETE CASCADE
);

CREATE INDEX idx_user_email ON "User"(Email);
CREATE INDEX idx_user_username ON "User"(Username);
CREATE INDEX idx_quiz_user ON Quiz(UserID);
CREATE INDEX idx_question_movie ON Question(MovieID);
CREATE INDEX idx_question_difficulty ON Question(Difficulty);
CREATE INDEX idx_answer_quiz ON Answer(QuizSessionID);
CREATE INDEX idx_answer_question ON Answer(QuestionID);
CREATE INDEX idx_moviecast_movie ON MovieCast(MovieID);
CREATE INDEX idx_moviecast_actor ON MovieCast(ActorID);
