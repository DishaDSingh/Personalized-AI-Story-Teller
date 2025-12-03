import { Check, User } from 'lucide-react';
import type { Database } from '../lib/database.types';

type VoiceProfile = Database['public']['Tables']['voice_profiles']['Row'];

interface VoiceSelectorProps {
  voices: VoiceProfile[];
  selectedVoice: VoiceProfile | null;
  onSelectVoice: (voice: VoiceProfile) => void;
}

export default function VoiceSelector({ voices, selectedVoice, onSelectVoice }: VoiceSelectorProps) {
  const getGenderColor = (gender: string) => {
    return gender === 'female' ? 'from-pink-500 to-rose-500' : 'from-blue-500 to-indigo-500';
  };

  const getAgeIcon = (ageGroup: string) => {
    if (ageGroup === 'elderly') return '👵';
    if (ageGroup === 'child') return '👶';
    return '👤';
  };

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-3">
        Select Voice
      </label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {voices.map((voice) => (
          <button
            key={voice.id}
            onClick={() => onSelectVoice(voice)}
            className={`relative p-4 rounded-xl border-2 transition-all duration-200 text-left ${
              selectedVoice?.id === voice.id
                ? 'border-amber-500 bg-amber-50 shadow-md'
                : 'border-gray-200 hover:border-gray-300 bg-white'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg bg-gradient-to-br ${getGenderColor(voice.gender)}`}>
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-900">{voice.name}</h3>
                  <span className="text-lg">{getAgeIcon(voice.age_group)}</span>
                </div>
                <p className="text-xs text-gray-600 mt-1 line-clamp-2">{voice.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-700">
                    {voice.language}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    voice.gender === 'female' ? 'bg-pink-100 text-pink-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {voice.gender}
                  </span>
                </div>
              </div>
              {selectedVoice?.id === voice.id && (
                <div className="absolute top-3 right-3 p-1 bg-amber-500 rounded-full">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
