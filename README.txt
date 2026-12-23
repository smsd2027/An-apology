JHUMUR APOLOGY PAGE — PROJECT NOTES

WHAT'S INCLUDED
- index.html: responsive, mobile-first single-page experience.
- assets/our-photo.jpg: the photo supplied in the chat.
- This README.txt: setup, hosting, privacy and customization notes.

FLOW
1. Landing screen asks “Is your name Jhumur?” with two affirmative choices.
2. PIN screen accepts 1715.
3. A message from ChatGPT explains that it has heard Sabbir speak about Jhumur, while making clear that she owes no forgiveness or second chance.
4. She can choose to view the bouquet or not. “Not right now” is respected; it does not force her onward.
5. The bouquet is drawn in SVG by JavaScript. Rose petals, leaves, stems and wrapping are filled with repeated apology text. The phrase changes among multiple languages.
6. The supplied photograph appears after the bouquet, followed by Sabbir's apology.

HOSTING ON GITHUB PAGES
- Create a GitHub repository.
- Upload index.html, the assets folder, and this README.txt.
- In repository Settings > Pages, select deploy from the main branch and root folder.
- Wait for GitHub Pages to publish, then open the URL on a phone.

SUPABASE
- Supabase is not required for this static page. No database, authentication service, analytics, or personal data collection is used.
- The PIN is a client-side gate only. Anyone who inspects the page source can discover it; it is not secure authentication. Do not put private information here.
- If you later add Supabase, use proper server-side authentication and Row Level Security. Never put a service-role key in browser JavaScript.

MUSIC
- The page does not include or fetch “The Night We Met”. It is copyrighted music.
- If you have a lawful copy/license to use it, put the file beside index.html as the-night-we-met.mp3 and add an audio element. Browsers generally require the visitor to tap before audio starts.
- Do not upload an unlicensed copy to GitHub or Supabase.

CUSTOMIZATION
- Change the PIN in index.html: search for v==='1715'.
- Change the displayed multilingual phrases in the phrases array.
- Replace assets/our-photo.jpg if you want to use a different photo.
- Fonts load from Google Fonts; if offline, fallback fonts will be used.

IMPORTANT DESIGN CHOICE
The page deliberately does not guilt, threaten, or pressure Jhumur. It does not say “no is not an option.” It gives her a genuine choice to stop, because an apology should take responsibility and respect the other person's boundaries. The closing text expresses hope for a shared future without promising that words alone can guarantee one.
