# Ayaan Pouranik — Portfolio website

A simple, mobile-friendly portfolio site for Ayaan Pouranik. It uses plain HTML, CSS and JavaScript—there is nothing to install or build.

## Preview it on your computer

1. Open this folder in Visual Studio Code.
2. In the file list on the left, open `index.html`.
3. Right-click inside the page and choose **Open with Live Server** if that extension is installed. The work gallery loads its data from a JSON file, so it needs Live Server or the published website to preview correctly.
4. The photos used by the site are in the `assets` folder. Keep that folder beside `index.html`.

## Publish with GitHub Pages

The site is live at [ayaan111-bot.github.io/Ayaan-porfolio](https://ayaan111-bot.github.io/Ayaan-porfolio/) and is published from the public repository [`Ayaan111-bot/Ayaan-porfolio`](https://github.com/Ayaan111-bot/Ayaan-porfolio). The public website includes the phone number, email address and portfolio photos, so anyone can view them.

Updates pushed to the `main` branch are published automatically by GitHub Pages.

## Add a Reel or photo

After the one-time Pages CMS connection is complete:

1. Open [Pages CMS](https://app.pagescms.org) and sign in with GitHub.
2. Open `Ayaan111-bot/Ayaan-porfolio`, then choose **Work gallery**.
3. Add a new item, choose **Reel** or **Photo**, and fill in its title and category.
4. Upload a photo or Reel cover. For Reels, paste the public Instagram or YouTube link into **Reel link**. For a photo, leave that field empty.
5. Choose **Save**. Pages CMS commits the update to GitHub, and the website updates automatically after GitHub Pages finishes publishing.

Use JPG, PNG or WebP images up to 5 MB. Upload a cover image for every Reel; the video itself stays on Instagram or YouTube.

## Changing your details

- Edit the text in `index.html`.
- Change colors, spacing and layout in `styles.css`.
- Replace the pictures in `assets` with your own images, keeping the image filenames the same, or update the image paths in `index.html`.
- After making changes, open **Terminal → New Terminal** in Visual Studio Code and run `git add .`, `git commit -m "Update portfolio"`, and `git push` to update the live site.

If Git asks you to sign in, finish the sign-in in the browser it opens. Never share your password or verification codes in chat.
