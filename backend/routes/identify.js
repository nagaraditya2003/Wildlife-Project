const express  = require('express');
const multer   = require('multer');
const fs       = require('fs');
const path     = require('path');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegStatic = require('ffmpeg-static');
const Anthropic = require('@anthropic-ai/sdk');
const Detection = require('../models/Detection');

const router = express.Router();
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

ffmpeg.setFfmpegPath(ffmpegStatic);
// Multer config — saves to /uploads temporarily
const upload = multer({ dest: 'uploads/' });

// ── Claude system prompt ──────────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are a senior wildlife biologist and IUCN Red List expert.
When given an image of a wild animal or bird, identify the species with maximum accuracy.
Return ONLY a valid raw JSON object — no markdown, no backticks, no explanation.

Use this exact structure:
{
  "identified": true,
  "confidence": 85,
  "common_name": "Bengal Tiger",
  "scientific_name": "Panthera tigris tigris",
  "family": "Felidae",
  "order": "Carnivora",
  "iucn_status": "Endangered",
  "population_trend": "Decreasing",
  "estimated_population": "2500-3000 individuals",
  "habitat": ["Tropical forests", "Mangrove swamps", "Grasslands"],
  "geographic_range": ["India", "Bangladesh", "Nepal", "Bhutan"],
  "threats": ["Habitat loss", "Poaching", "Human-wildlife conflict"],
  "conservation_actions": ["Project Tiger", "Protected reserves", "Anti-poaching units"],
  "interesting_facts": ["Strongest big cat in Asia", "Each tiger has unique stripes"],
  "similar_species": ["Siberian Tiger", "Sumatran Tiger"],
  "reason_not_identified": ""
}

If you cannot identify the species, return:
{
  "identified": false,
  "confidence": 0,
  "reason_not_identified": "explain why here",
  ... all other fields as empty strings or empty arrays
}

IUCN status must be one of: Extinct, Extinct in Wild, Critically Endangered, Endangered, Vulnerable, Near Threatened, Least Concern, Data Deficient, Not Evaluated`;

// ── Helper: clean up temp files ───────────────────────────────────────────────
const cleanup = (...paths) => {
  paths.forEach(p => { try { if (p && fs.existsSync(p)) fs.unlinkSync(p); } catch (_) {} });
};

// ── Helper: call Claude with a base64 image ───────────────────────────────────
const classifyWithClaude = async (imagePath, mimeType = 'image/jpeg', prompt = 'Identify the wildlife species in this image.') => {
  const imageBuffer = fs.readFileSync(imagePath);
  const base64Image = imageBuffer.toString('base64');

  const response = await client.messages.create({
    model: 'claude-opus-4-5',
    max_tokens: 1500,
    system: SYSTEM_PROMPT,
    messages: [{
      role: 'user',
      content: [
        { type: 'image', source: { type: 'base64', media_type: mimeType, data: base64Image } },
        { type: 'text', text: prompt }
      ]
    }]
  });

  const raw = response.content[0].text.trim();
  // Strip any accidental markdown fences just in case
  const clean = raw.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
};

// POST /api/identify/detect  ← ImageAnalysis.jsx calls this
router.post('/detect', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

  try {
    const mimeType   = req.file.mimetype;
    const imageBuffer = fs.readFileSync(req.file.path);
    const base64Image = imageBuffer.toString('base64');
    const imageDataUrl = `data:${mimeType};base64,${base64Image}`; // ← for display

    const result = await classifyWithClaude(
      req.file.path,
      mimeType,
      'Identify the wildlife species in this image and return the full conservation JSON.'
    );

    // Save to MongoDB including the image
    // const detection = new Detection({
    //   type: 'image',
    //   image: imageDataUrl, // ← stored here
    //   ...result
    // });
    // await detection.save();

    // Return image back to frontend so ImageResult can display it
    res.json({ success: true, image: imageDataUrl, ...result });

  } catch (err) {
    console.error('Image detection error:', err.message);
    res.status(500).json({ error: err.message });
  } finally {
    cleanup(req.file?.path);
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/identify/audio   ← AudioAnalysis.jsx will call this
// Field name: "audio"
// Strategy: convert audio → spectrogram image → send to Claude Vision
// ─────────────────────────────────────────────────────────────────────────────
router.post('/audio', upload.single('audio'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No audio uploaded' });

  const spectrogramPath = `uploads/spectrogram_${Date.now()}.png`;

  try {
    // Convert audio to spectrogram image using ffmpeg
    await new Promise((resolve, reject) => {
  ffmpeg(req.file.path)
    .complexFilter([
      'showspectrumpic=s=900x400:color=intensity:scale=cbrt:saturation=5'
    ])
    .output(spectrogramPath)
    .outputOptions(['-update', '1'])   // ← this is the fix for Windows
    .on('end', resolve)
    .on('error', reject)
    .run();
});

    const result = await classifyWithClaude(
  spectrogramPath,
  'image/png',
  `This is a high-quality audio spectrogram of a wildlife sound recording.
The X-axis shows time, Y-axis shows frequency (Hz), and colors show intensity.
Analyze the frequency patterns, call structure, and energy distribution to identify the wildlife species.
Low frequency rumbles suggest large mammals. High frequency chirps suggest birds or bats.
Return the full JSON conservation profile.`
);

    const spectrogramBuffer = fs.readFileSync(spectrogramPath);
const spectrogramBase64 = spectrogramBuffer.toString('base64');
const imageDataUrl = `data:image/png;base64,${spectrogramBase64}`;

// const detection = new Detection({ type: 'audio', image: imageDataUrl, ...result });
// await detection.save();
res.json({ success: true, image: imageDataUrl, ...result });
  } catch (err) {
    console.error('Audio detection error:', err.message);
    res.status(500).json({ error: err.message });
  } finally {
    cleanup(req.file?.path, spectrogramPath);
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/identify/video   ← VideoAnalysis.jsx will call this
// Field name: "video"
// Strategy: extract frame at 2s → send to Claude Vision
// ─────────────────────────────────────────────────────────────────────────────
router.post('/video', upload.single('video'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No video uploaded' });

  const framePath = `uploads/frame_${Date.now()}.jpg`;

  try {
    // Extract frame at 2 seconds
    await new Promise((resolve, reject) => {
      ffmpeg(req.file.path)
        .screenshots({
          timestamps: ['2'],
          filename: path.basename(framePath),
          folder: 'uploads/',
          size: '1280x720'
        })
        .on('end', resolve)
        .on('error', reject);
    });

    const result = await classifyWithClaude(
      framePath,
      'image/jpeg',
      'This is a frame extracted from a wildlife video. Identify the species and return the full conservation JSON.'
    );

   const frameBuffer = fs.readFileSync(framePath);
const frameBase64 = frameBuffer.toString('base64');
const imageDataUrl = `data:image/jpeg;base64,${frameBase64}`;

// const detection = new Detection({ type: 'video', image: imageDataUrl, ...result });
// await detection.save();
res.json({ success: true, image: imageDataUrl, ...result });
  } catch (err) {
    console.error('Video detection error:', err.message);
    res.status(500).json({ error: err.message });
  } finally {
    cleanup(req.file?.path, framePath);
  }
});

module.exports = router;