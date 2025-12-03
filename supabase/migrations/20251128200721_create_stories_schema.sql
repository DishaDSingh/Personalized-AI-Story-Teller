/*
  # Create Stories Schema for AI Voice Generator

  ## Overview
  This migration creates the database schema for an AI-powered storytelling application
  that generates audio stories using Murf AI voice synthesis.

  ## New Tables
  
  ### `stories`
  - `id` (uuid, primary key) - Unique identifier for each story
  - `title` (text) - Title of the story
  - `content` (text) - The story text content
  - `voice_name` (text) - Name of the Murf AI voice used
  - `voice_id` (text) - Murf AI voice identifier
  - `audio_url` (text, nullable) - URL to the generated audio file
  - `duration` (integer, nullable) - Duration of audio in seconds
  - `created_at` (timestamptz) - When the story was created
  - `user_id` (uuid, nullable) - User who created the story (for future auth)
  
  ### `voice_profiles`
  - `id` (uuid, primary key) - Unique identifier for voice profile
  - `name` (text) - Display name for the voice
  - `murf_voice_id` (text) - Murf AI voice identifier
  - `language` (text) - Language code (e.g., 'en-IN', 'en-US')
  - `gender` (text) - Voice gender
  - `age_group` (text) - Age category (child, adult, elderly)
  - `description` (text, nullable) - Description of the voice
  - `is_active` (boolean) - Whether the voice is currently available
  - `created_at` (timestamptz) - When the voice profile was added

  ## Security
  - Enable RLS on both tables
  - Allow public read access for voice profiles
  - Allow anyone to create and read stories (can be restricted later with auth)
  
  ## Notes
  - Voice profiles will be pre-populated with popular Indian voices
  - Stories table designed to support future user authentication
  - Audio URLs will be stored after Murf AI generation
*/

-- Create stories table
CREATE TABLE IF NOT EXISTS stories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  voice_name text NOT NULL,
  voice_id text NOT NULL,
  audio_url text,
  duration integer,
  created_at timestamptz DEFAULT now(),
  user_id uuid
);

-- Create voice profiles table
CREATE TABLE IF NOT EXISTS voice_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  murf_voice_id text NOT NULL UNIQUE,
  language text NOT NULL DEFAULT 'en-IN',
  gender text NOT NULL,
  age_group text NOT NULL,
  description text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE voice_profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies for stories
CREATE POLICY "Anyone can read stories"
  ON stories FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create stories"
  ON stories FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update stories"
  ON stories FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- RLS Policies for voice_profiles
CREATE POLICY "Anyone can read voice profiles"
  ON voice_profiles FOR SELECT
  USING (is_active = true);

-- Insert some popular Indian voice profiles
INSERT INTO voice_profiles (name, murf_voice_id, language, gender, age_group, description) VALUES
  ('Priya', 'en-IN-priya', 'en-IN', 'female', 'adult', 'Warm and soothing female voice, perfect for bedtime stories'),
  ('Ravi', 'en-IN-ravi', 'en-IN', 'male', 'adult', 'Gentle and calm male voice, ideal for storytelling'),
  ('Meera', 'en-IN-meera', 'en-IN', 'female', 'elderly', 'Grandmotherly voice with wisdom and warmth'),
  ('Arjun', 'en-IN-arjun', 'en-IN', 'male', 'adult', 'Strong yet comforting male voice'),
  ('Anjali', 'en-IN-anjali', 'en-IN', 'female', 'adult', 'Sweet and nurturing voice for children')
ON CONFLICT (murf_voice_id) DO NOTHING;
