import { useState } from 'react';
import { Moon, Headphones } from 'lucide-react';
import StoryGenerator from './components/StoryGenerator';
import StoryHistory from './components/StoryHistory';
import AudioPlayer from './components/AudioPlayer';
import type { Database } from './lib/database.types';

type Story = Database['public']['Tables']['stories']['Row'];

function App() {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  const handlePlayStory = (story: Story) => {
    setSelectedStory(story);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-4 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl shadow-xl">
              <Moon className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900">
              Bedtime Stories
            </h1>
          </div>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Bring comfort and joy to children with AI-generated stories narrated in familiar voices.
            Create magical bedtime moments that help little ones drift into peaceful sleep.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-600">
            <Headphones className="w-4 h-4" />
            <span>Powered by Murf AI voice synthesis</span>
          </div>
        </header>

        <div className="space-y-8">
          {selectedStory && selectedStory.audio_url && (
            <AudioPlayer
              title={selectedStory.title}
              audioUrl={selectedStory.audio_url}
              duration={selectedStory.duration || 0}
            />
          )}

          <StoryGenerator />

          <StoryHistory onPlayStory={handlePlayStory} />
        </div>

        <footer className="text-center mt-16 pb-8">
          <p className="text-sm text-gray-600">
            Made with love for parents and grandparents everywhere
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
