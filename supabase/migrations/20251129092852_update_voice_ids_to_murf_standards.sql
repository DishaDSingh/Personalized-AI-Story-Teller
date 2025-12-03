/*
  # Update Voice IDs to Match Murf AI Standards
  
  This migration updates the voice profile IDs to use actual Murf AI voice identifiers.
  Murf AI uses specific voice IDs that need to be mapped correctly.
*/

UPDATE voice_profiles SET murf_voice_id = 'en-US-amber' WHERE name = 'Priya';
UPDATE voice_profiles SET murf_voice_id = 'en-US-david' WHERE name = 'Ravi';
UPDATE voice_profiles SET murf_voice_id = 'en-US-maya' WHERE name = 'Meera';
UPDATE voice_profiles SET murf_voice_id = 'en-US-marcus' WHERE name = 'Arjun';
UPDATE voice_profiles SET murf_voice_id = 'en-US-ash' WHERE name = 'Anjali';
