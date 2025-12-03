import { useState, useEffect } from 'react';
import { Clock, Play, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';

type Story = Database['public']['Tables']['stories']['Row'];

interface StoryHistoryProps {
  onPlayStory: (story: Story) => void;
}

export default function StoryHistory({ onPlayStory }: StoryHistoryProps) {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStories();
  }, []);

  const loadStories = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('stories')
      .select('*')
      .not('audio_url', 'is', null)
      .order('created_at', { ascending: false })
      .limit(10);

    if (data && !error) {
      setStories(data);
    }
    setLoading(false);
  };

  const deleteStory = async (id: string) => {
    if (!confirm('Are you sure you want to delete this story?')) {
      return;
    }

    const { error } = await supabase
      .from('stories')
      .delete()
      .eq('id', id);

    if (!error) {
      setStories(stories.filter(s => s.id !== id));
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 bg-gray-100 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (stories.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
        <div className="text-gray-400 mb-2">
          <Clock className="w-12 h-12 mx-auto" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">No Stories Yet</h3>
        <p className="text-gray-600 text-sm">Generate your first story to get started</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="w-5 h-5 text-gray-700" />
        <h2 className="text-xl font-bold text-gray-900">Recent Stories</h2>
      </div>

      <div className="space-y-3">
        {stories.map((story) => (
          <div
            key={story.id}
            className="group p-4 rounded-xl border-2 border-gray-100 hover:border-amber-200 hover:bg-amber-50 transition-all"
          >
            <div className="flex items-center gap-4">
              <button
                onClick={() => onPlayStory(story)}
                className="p-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all shadow-sm"
              >
                <Play className="w-4 h-4" />
              </button>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 truncate">{story.title}</h3>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-600">
                  <span>{story.voice_name}</span>
                  <span>•</span>
                  <span>{formatDate(story.created_at)}</span>
                  {story.duration && (
                    <>
                      <span>•</span>
                      <span>{Math.floor(story.duration / 60)}:{(story.duration % 60).toString().padStart(2, '0')}</span>
                    </>
                  )}
                </div>
              </div>

              <button
                onClick={() => deleteStory(story.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
