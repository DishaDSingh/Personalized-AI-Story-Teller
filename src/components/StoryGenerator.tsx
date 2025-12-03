import { useState, useEffect } from 'react';
import { BookOpen, Sparkles, Wand2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';
import VoiceSelector from './VoiceSelector';
import AudioPlayer from './AudioPlayer';

type VoiceProfile = Database['public']['Tables']['voice_profiles']['Row'];

interface GeneratedStory {
  id: string;
  title: string;
  audioUrl: string;
  duration: number;
}

export default function StoryGenerator() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedVoice, setSelectedVoice] = useState<VoiceProfile | null>(null);
  const [voices, setVoices] = useState<VoiceProfile[]>([]);
  const [loading, setLoading] = useState(false);
  const [generatingWithAI, setGeneratingWithAI] = useState(false);
  const [generatedStory, setGeneratedStory] = useState<GeneratedStory | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [useGemini, setUseGemini] = useState(false);

  useEffect(() => {
    loadVoices();
  }, []);

  const loadVoices = async () => {
    const { data, error } = await supabase
      .from('voice_profiles')
      .select('*')
      .eq('is_active', true)
      .order('name');

    if (data && !error) {
      setVoices(data);
      if (data.length > 0) {
        setSelectedVoice(data[0]);
      }
    }
  };

  const generateWithGemini = async () => {
    if (!title.trim()) {
      setError('Please enter a story title');
      return;
    }

    setGeneratingWithAI(true);
    setError(null);
    try {
      const geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!geminiApiKey) {
        setError('Gemini API key not configured');
        return;
      }

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-story-with-gemini`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title: title.trim(),
            geminiApiKey,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const errorMsg = data.details || data.error || 'Failed to generate story with Gemini';
        console.error('Gemini API Error:', { status: response.status, error: errorMsg, data });
        setError(errorMsg);
        return;
      }

      setContent(data.content);
      setUseGemini(true);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate story. Please try again.';
      console.error('Error generating story:', errorMessage);
      setError(errorMessage);
    } finally {
      setGeneratingWithAI(false);
    }
  };

  const handleGenerate = async () => {
    if (!title.trim() || !content.trim() || !selectedVoice) {
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const apiKey = import.meta.env.MURF_AI_API_KEY;
      const requestBody = {
        title,
        content,
        voiceId: selectedVoice.murf_voice_id,
        voiceName: selectedVoice.name,
        murfApiKey: apiKey,
      };

      console.log('Sending request with voice ID:', selectedVoice.murf_voice_id);
      console.log('API Key present:', !!apiKey);

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-story-audio`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const errorMsg = data.details || data.error || 'Failed to generate story';
        console.error('API Error:', { status: response.status, error: errorMsg, data });
        setError(errorMsg);
        throw new Error(errorMsg);
      }

      setGeneratedStory({
        id: data.storyId,
        title: data.title,
        audioUrl: data.audioUrl,
        duration: data.duration,
      });
      setTitle('');
      setContent('');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate story. Please try again.';
      console.error('Error generating story:', errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Create a Story</h2>
            <p className="text-gray-600 text-sm">Bring your stories to life with AI voices</p>
          </div>
        </div>

        <div className="space-y-5">
          {error && (
            <div className="p-4 bg-red-50 border-2 border-red-200 rounded-xl">
              <p className="text-sm text-red-800 font-medium">Error: {error}</p>
            </div>
          )}

          <div>
            <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">
              Story Title
            </label>
            <div className="flex gap-2">
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., The Magical Forest Adventure"
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:ring-0 transition-colors"
              />
              <button
                onClick={generateWithGemini}
                disabled={generatingWithAI || !title.trim()}
                className="px-4 py-3 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2 whitespace-nowrap"
                title="Generate story using Gemini AI"
              >
                {generatingWithAI ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    Generate with AI
                  </>
                )}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="content" className="block text-sm font-semibold text-gray-700 mb-2">
              Story Content {useGemini && <span className="text-blue-500 text-xs font-normal">(Generated by Gemini)</span>}
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                setUseGemini(false);
              }}
              placeholder="Once upon a time, in a land far away..."
              rows={8}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:ring-0 transition-colors resize-none"
            />
          </div>

          <VoiceSelector
            voices={voices}
            selectedVoice={selectedVoice}
            onSelectVoice={setSelectedVoice}
          />

          <button
            onClick={handleGenerate}
            disabled={loading || !title.trim() || !content.trim() || !selectedVoice}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-4 px-6 rounded-xl hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                Generating Your Story...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Story Audio
              </>
            )}
          </button>
        </div>
      </div>

      {generatedStory && (
        <AudioPlayer
          title={generatedStory.title}
          audioUrl={generatedStory.audioUrl}
          duration={generatedStory.duration}
        />
      )}
    </div>
  );
}
