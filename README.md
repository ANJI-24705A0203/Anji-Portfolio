# Anji Gandla - Portfolio Website

## Folder structure
```
anji-portfolio/
  index.html      <- page content (text, sections)
  styles.css      <- colours, fonts, layout
  script.js       <- menu, tabs, theme switch, back-to-top
  assets/
    profile.jpg              <- YOU ADD (your photo)
    Anji_Gandla_Resume.pdf   <- YOU ADD (your resume)
  README.md       <- this guide
```

## 1. Add your profile photo
1. Pick a clear, front-facing photo, portrait shape.
2. Rename it exactly `profile.jpg`.
3. Copy it into the `assets` folder.
Until you do, the site shows your initials "AG". Nothing breaks.

## 2. Add your resume
1. Save your resume as a PDF.
2. Rename it exactly `Anji_Gandla_Resume.pdf`.
3. Copy it into the `assets` folder.
The "Download Resume" button then downloads it. If the file is missing, the button gives a "file not found" error, so add it before publishing.

## 3. Change text, images and project details
1. Right-click `index.html` > Open with > Notepad (or install the free VS Code editor).
2. Press Ctrl+F and search for the words you want to change (for example "About me").
3. Edit only the words between the `>` and `<` symbols. Do not delete the symbols.
4. Save with Ctrl+S, then refresh the browser tab.

Where to change things:
- **Certifications:** search `[Certification name]`. Replace each placeholder box with real details. To add another, copy a whole `<article class="card ph-card"> ... </article>` block and paste it below.
- **Mini project components:** search `[Add the other confirmed components here]`.
- **Project results:** search `Expected outcomes`. Add real results only after your simulations are finished.
- **Colours:** open `styles.css`. The first lines (`--bg`, `--cyan`, `--blue`) control all colours.

## 4. Test locally
1. Open the `anji-portfolio` folder and double-click `index.html`. It opens in your browser.
2. Check: every menu link scrolls to its section, project tabs switch, the moon button changes theme, Download Resume downloads your PDF, LinkedIn opens in a new tab, email opens your mail app.
3. Phone view: press F12 in Chrome, then Ctrl+Shift+M, and choose a phone size.
(The fonts need internet. Offline, the site uses your computer's default fonts.)

## 5. Publish free with GitHub Pages
1. Go to github.com and sign up (free).
2. Click **+** (top right) > **New repository**.
3. Name it `anji-portfolio`, keep it **Public**, click **Create repository**.
4. Click **uploading an existing file**.
5. Open your `anji-portfolio` folder, select everything inside it (index.html, styles.css, script.js, and the assets folder) and drag it into the browser page. Make sure `index.html` is at the top level, not inside another folder.
6. Click **Commit changes**.
7. Go to **Settings** > **Pages** (left menu).
8. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
9. Wait 1-3 minutes and refresh. GitHub shows your link: `https://YOUR-USERNAME.github.io/anji-portfolio/`
10. Open the link and run the checks from step 4.

To update later: open the repository, click the file, click the pencil icon, edit, and Commit changes. To replace the photo or resume, use **Add file** > **Upload files** with the same file name.

## 6. Add the link to LinkedIn
1. Open linkedin.com/in/anji-gandla and click the pencil next to your profile intro.
2. Under **Contact info**, click the pencil, then **Add website**. Paste your GitHub Pages link, choose type **Portfolio**, and Save.
3. Optional: on your resume and in your LinkedIn "Featured" section, add the same link.
4. Optional: add the link to your email signature.

## Honest-content note
The final-year project is shown as ongoing, with no results claimed. Keep it that way until your simulations are finished. Certifications are placeholders, so do not publish with the placeholder boxes still showing: fill them in or delete them.
