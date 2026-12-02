-- Combined PostgreSQL migrations for Vercel Postgres
-- Run this file to set up the entire database schema

-- Initial schema for Pink Romance application (PostgreSQL)
-- Creates tables for visits, click events, answers, and date submissions

-- Visits table: stores each unique session
CREATE TABLE IF NOT EXISTS visits (
    id SERIAL PRIMARY KEY,
    session_id TEXT NOT NULL UNIQUE,
    visitor_id TEXT NOT NULL,
    visitor_name TEXT NOT NULL,
    started_at TIMESTAMP WITH TIME ZONE NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE,
    status TEXT NOT NULL DEFAULT 'in_progress',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_visits_session_id ON visits(session_id);
CREATE INDEX IF NOT EXISTS idx_visits_visitor_id ON visits(visitor_id);
CREATE INDEX IF NOT EXISTS idx_visits_started_at ON visits(started_at);

-- Click events table: tracks all user interactions
CREATE TABLE IF NOT EXISTS click_events (
    id SERIAL PRIMARY KEY,
    session_id TEXT NOT NULL,
    visitor_id TEXT NOT NULL,
    visitor_name TEXT NOT NULL,
    event_type TEXT NOT NULL,
    question_number INTEGER,
    event_data TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES visits(session_id)
);

CREATE INDEX IF NOT EXISTS idx_click_events_session_id ON click_events(session_id);
CREATE INDEX IF NOT EXISTS idx_click_events_visitor_id ON click_events(visitor_id);
CREATE INDEX IF NOT EXISTS idx_click_events_type ON click_events(event_type);
CREATE INDEX IF NOT EXISTS idx_click_events_created_at ON click_events(created_at);

-- Answers table: stores responses to each question
CREATE TABLE IF NOT EXISTS answers (
    id SERIAL PRIMARY KEY,
    session_id TEXT NOT NULL,
    visitor_id TEXT NOT NULL,
    visitor_name TEXT NOT NULL,
    question_number INTEGER NOT NULL,
    question_text TEXT NOT NULL,
    answer TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES visits(session_id)
);

CREATE INDEX IF NOT EXISTS idx_answers_session_id ON answers(session_id);
CREATE INDEX IF NOT EXISTS idx_answers_visitor_id ON answers(visitor_id);
CREATE INDEX IF NOT EXISTS idx_answers_question_number ON answers(question_number);

-- Date submissions table: stores selected date and time
CREATE TABLE IF NOT EXISTS date_submissions (
    id SERIAL PRIMARY KEY,
    session_id TEXT NOT NULL UNIQUE,
    visitor_id TEXT NOT NULL,
    visitor_name TEXT NOT NULL,
    selected_date TEXT NOT NULL,
    selected_time TEXT NOT NULL,
    submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES visits(session_id)
);

CREATE INDEX IF NOT EXISTS idx_date_submissions_session_id ON date_submissions(session_id);
CREATE INDEX IF NOT EXISTS idx_date_submissions_visitor_id ON date_submissions(visitor_id);
CREATE INDEX IF NOT EXISTS idx_date_submissions_submitted_at ON date_submissions(submitted_at);

-- Add users table for storing user information (PostgreSQL)
-- This allows visitors to be identified by ID only, without needing name in URL

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    user_id TEXT NOT NULL UNIQUE,
    user_name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_user_id ON users(user_id);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);
