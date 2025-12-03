/*
  # Fix Murf AI Voice IDs to Use Real Voice Names
  
  Updates voice profiles to use actual Murf AI voice names from their API.
  These are the correct voice identifiers supported by Murf AI's /v1/speech/generate endpoint.
*/

UPDATE voice_profiles SET murf_voice_id = 'Alicia' WHERE name = 'Priya';
UPDATE voice_profiles SET murf_voice_id = 'Ken' WHERE name = 'Ravi';
UPDATE voice_profiles SET murf_voice_id = 'Hazel' WHERE name = 'Meera';
UPDATE voice_profiles SET murf_voice_id = 'Caleb' WHERE name = 'Arjun';
UPDATE voice_profiles SET murf_voice_id = 'Daisy' WHERE name = 'Anjali';
