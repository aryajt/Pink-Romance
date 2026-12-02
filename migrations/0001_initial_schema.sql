-- Initial schema for Pink Romance application
-- Creates tables for visits, click events, answers, and date submissions

-- Visits table: stores each unique session
CREATE TABLE IF NOT EXISTS visits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT NOT NULL UNIQUE,
    visitor_id TEXT NOT NULL,
    visitor_name TEXT NOT NULL,
    started_at TEXT NOT NULL,
    completed_at TEXT,
    status TEXT NOT NULL DEFAULT 'in_progress',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_visits_session_id ON visits(session_id);
CREATE INDEX idx_visits_visitor_id ON visits(visitor_id);
CREATE INDEX idx_visits_started_at ON visits(started_at);

-- Click events table: tracks all user interactions
CREATE TABLE IF NOT EXISTS click_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT NOT NULL,
    visitor_id TEXT NOT NULL,
    visitor_name TEXT NOT NULL,
    event_type TEXT NOT NULL,
    question_number INTEGER,
    event_data TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (session_id) REFERENCES visits(session_id)
);

CREATE INDEX idx_click_events_session_id ON click_events(session_id);
CREATE INDEX idx_click_events_visitor_id ON click_events(visitor_id);
CREATE INDEX idx_click_events_type ON click_events(event_type);
CREATE INDEX idx_click_events_created_at ON click_events(created_at);

-- Answers table: stores responses to each question
CREATE TABLE IF NOT EXISTS answers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT NOT NULL,
    visitor_id TEXT NOT NULL,
    visitor_name TEXT NOT NULL,
    question_number INTEGER NOT NULL,
    question_text TEXT NOT NULL,
    answer TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (session_id) REFERENCES visits(session_id)
);

CREATE INDEX idx_answers_session_id ON answers(session_id);
CREATE INDEX idx_answers_visitor_id ON answers(visitor_id);
CREATE INDEX idx_answers_question_number ON answers(question_number);

-- Date submissions table: stores selected date and time
CREATE TABLE IF NOT EXISTS date_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT NOT NULL UNIQUE,
    visitor_id TEXT NOT NULL,
    visitor_name TEXT NOT NULL,
    selected_date TEXT NOT NULL,
    selected_time TEXT NOT NULL,
    submitted_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (session_id) REFERENCES visits(session_id)
);

CREATE INDEX idx_date_submissions_session_id ON date_submissions(session_id);
CREATE INDEX idx_date_submissions_visitor_id ON date_submissions(visitor_id);
CREATE INDEX idx_date_submissions_submitted_at ON date_submissions(submitted_at);
