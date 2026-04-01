CREATE DATABASE IF NOT EXISTS task_03_ticket_home_search;
USE task_03_ticket_home_search;

CREATE TABLE IF NOT EXISTS events (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(160) NOT NULL,
  poster TEXT NOT NULL,
  release_date DATE NOT NULL
);

INSERT INTO events (title, poster, release_date) VALUES
('Moonlight City', 'https://images.unsplash.com/photo-1489599832529-2fbb214c7d86?w=500', '2026-03-11'),
('Future Arena Concert', 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=500', '2026-04-20'),
('Skyline Festival', 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500', '2026-05-05');
