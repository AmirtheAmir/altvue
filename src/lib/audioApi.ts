import { supabase } from "@/lib/supabaseClient";
import type { AudioTrack, AudioTrackRow } from "@/types";

const AUDIO_BUCKET = "audio";

export const getAudioUrl = (path: string): string => {
  const { data } = supabase.storage.from(AUDIO_BUCKET).getPublicUrl(path);

  return data.publicUrl;
};

export const fetchAudioTracks = async (type?: string): Promise<AudioTrack[]> => {
  let query = supabase
    .from("audio_tracks")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (type) {
    query = query.eq("type", type);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as AudioTrackRow[])
    .filter(
      (track): track is AudioTrackRow & { file_path: string } =>
        Boolean(track.file_path),
    )
    .map((track) => ({
      ...track,
      filePath: track.file_path,
      url: getAudioUrl(track.file_path),
    }));
};
