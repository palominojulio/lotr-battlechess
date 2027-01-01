import { defineConfig } from 'vite';

/**
 * Local dev middleware `/api/yt-transcript?v=<VIDEO_ID>` so any YouTube link
 * can automatically fetch its real Spanish/English captions via Innertube without CORS blocks.
 */
function youtubeTranscriptProxyPlugin() {
  return {
    name: 'youtube-transcript-proxy',
    configureServer(server) {
      server.middlewares.use('/api/yt-transcript', async (req, res) => {
        try {
          const urlObj = new URL(req.url || '/', 'http://localhost');
          const videoId = (urlObj.searchParams.get('v') || '').trim();
          if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Invalid videoId' }));
            return;
          }
          const playerRes = await fetch('https://www.youtube.com/youtubei/v1/player?prettyPrint=false', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': 'com.google.android.youtube/20.10.38 (Linux; U; Android 14)'
            },
            body: JSON.stringify({
              context: {
                client: { clientName: 'ANDROID', clientVersion: '20.10.38', hl: 'es', gl: 'ES' }
              },
              videoId
            })
          });
          const data = await playerRes.json();
          const tracks = data?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
          const preferred =
            tracks.find((t) => String(t.languageCode || '').startsWith('es')) ||
            tracks.find((t) => String(t.languageCode || '').startsWith('en')) ||
            tracks[0];
          if (!preferred?.baseUrl) {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'No captions available for this video' }));
            return;
          }
          const xmlRes = await fetch(preferred.baseUrl);
          const xml = await xmlRes.text();
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({
            videoId,
            title: data?.videoDetails?.title || '',
            author: data?.videoDetails?.author || '',
            description: data?.videoDetails?.shortDescription || '',
            lang: preferred.languageCode || 'es',
            xml
          }));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: String(err?.message || err) }));
        }
      });
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [youtubeTranscriptProxyPlugin()]
});
