import { nanoid } from 'nanoid';
import Url from '../models/urlModel.js';

export const shortenUrl = async (req, res) => {
  const { longUrl } = req.body;

  // Validate input
  if (!longUrl || !longUrl.startsWith('http')) {
    return res.status(400).json({ error: 'Invalid URL format' });
  }

  try {
    // Check if the URL already exists
    let url = await Url.findOne({ longUrl });
    if (url) {
      const shortUrl = `${req.protocol}://${req.get('host')}/${url.urlCode}`;
      return res.json({ shortUrl });
    }

    // Generate short code and save new URL
    const urlCode = nanoid(6);
    url = new Url({ longUrl, urlCode });
    await url.save();

    const shortUrl = `${req.protocol}://${req.get('host')}/${urlCode}`;
    res.status(201).json({ shortUrl });
  } catch (err) {
    console.error("❌ Server Error:", err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const redirectToLongUrl = async (req, res) => {
  const { code } = req.params;

  try {
    const url = await Url.findOne({ urlCode: code });
    if (url) {
      return res.redirect(url.longUrl);
    } else {
      return res.status(404).json({ error: 'Short URL not found' });
    }
  } catch (err) {
    console.error("❌ Redirect error:", err);
    res.status(500).json({ error: 'Server error' });
  }
};


export const redirectUrl = async (req, res) => {
  const { code } = req.params;

  try {
    const url = await Url.findOne({ urlCode: code });
    if (url) {
      return res.redirect(url.longUrl);
    } else {
      return res.status(404).json({ error: 'Short URL not found' });
    }
  } catch (err) {
    console.error("❌ Redirect error:", err);
    res.status(500).json({ error: 'Server error' });
  }
};
