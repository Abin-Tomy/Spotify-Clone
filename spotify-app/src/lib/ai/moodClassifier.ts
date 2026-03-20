// AI Mood Classifier - Placeholder
// Will use Google Gemini API for real classification

export type Mood = 'happy' | 'sad' | 'motivation' | 'adrenaline';

export interface MoodClassification {
    mood: Mood;
    confidence: number;
    emoji: string;
}

const moodEmojis: Record<Mood, string> = {
    happy: '😊',
    sad: '😢',
    motivation: '💪',
    adrenaline: '🔥',
};

export async function classifyMood(
    trackTitle: string,
    artistName: string,
    _albumName?: string
): Promise<MoodClassification> {
    // Placeholder - will use Gemini API
    console.log(`[AI] Classify mood for: ${trackTitle} by ${artistName}`);

    // Return random mood for demo
    const moods: Mood[] = ['happy', 'sad', 'motivation', 'adrenaline'];
    const mood = moods[Math.floor(Math.random() * moods.length)];

    return {
        mood,
        confidence: 0.7 + Math.random() * 0.3,
        emoji: moodEmojis[mood],
    };
}

export async function classifyLanguage(
    trackTitle: string,
    artistName: string
): Promise<{ language: string; confidence: number }> {
    // Placeholder
    console.log(`[AI] Classify language for: ${trackTitle} by ${artistName}`);
    return { language: 'English', confidence: 0.9 };
}

export async function suggestPlaylistName(
    trackTitles: string[]
): Promise<{ name: string; emoji: string }> {
    // Placeholder
    console.log(`[AI] Suggest playlist name for ${trackTitles.length} tracks`);
    return { name: 'My Playlist', emoji: '🎵' };
}

export async function detectMisplacedSong(
    track: { title: string; artist: string },
    playlistName: string,
    playlistMood: Mood
): Promise<{ isMisplaced: boolean; suggestedPlaylist?: string }> {
    // Placeholder
    console.log(`[AI] Check if ${track.title} is misplaced in ${playlistName}`);
    return { isMisplaced: false };
}
