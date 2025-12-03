import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface GenerateStoryRequest {
  title: string;
  content: string;
  voiceId: string;
  voiceName: string;
  murfApiKey?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { title, content, voiceId, voiceName, murfApiKey: clientApiKey }: GenerateStoryRequest = await req.json();

    if (!title || !content || !voiceId || !voiceName) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const murfApiKey = clientApiKey || Deno.env.get("MURF_AI_API_KEY");
    if (!murfApiKey) {
      return new Response(
        JSON.stringify({ error: "Murf AI API key not configured" }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const murfResponse = await fetch("https://api.murf.ai/v1/speech/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": murfApiKey,
      },
      body: JSON.stringify({
        voiceId: voiceId,
        text: content,
        format: "MP3",
        sampleRate: 24000,
      }),
    });

    if (!murfResponse.ok) {
      const errorText = await murfResponse.text();
      console.error("Murf AI API error status:", murfResponse.status);
      console.error("Murf AI API error:", errorText);
      return new Response(
        JSON.stringify({ error: "Failed to generate audio with Murf AI", details: errorText, status: murfResponse.status }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const murfData = await murfResponse.json();
    console.log("Murf AI response:", murfData);
    const audioUrl = murfData.audioFile || murfData.audioUrl || murfData.audio;
    const duration = murfData.duration || Math.ceil((content.length / 5) * 0.6);

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const supabase = createClient(supabaseUrl!, supabaseKey!);

    const { data: story, error: dbError } = await supabase
      .from("stories")
      .insert({
        title,
        content,
        voice_name: voiceName,
        voice_id: voiceId,
        audio_url: audioUrl,
        duration: Math.floor(duration),
      })
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      return new Response(
        JSON.stringify({ error: "Failed to save story", details: dbError.message }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    return new Response(
      JSON.stringify({
        storyId: story.id,
        title: story.title,
        audioUrl: story.audio_url,
        duration: story.duration,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error", details: error.message }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});