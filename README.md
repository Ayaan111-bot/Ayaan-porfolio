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

## Manage the work gallery

Open the unlisted [creator dashboard](admin.html) locally, or visit `https://ayaan111-bot.github.io/Ayaan-porfolio/admin.html` after it has been published. The dashboard links straight to this repository in [Pages CMS](https://app.pagescms.org), where you sign in with GitHub and open **Work gallery**.

On the first visit, sign in with GitHub and authorize Pages CMS for this repository. Choose **New entry**, select **Reel** or **Photo**, and fill in the title, category and optional caption. Upload a JPG, PNG or WebP image up to 5 MB. For a Reel, upload its cover and paste the public Instagram or YouTube link; the video itself stays on Instagram or YouTube. Choose **Save** to commit the change. GitHub Pages publishes it to the public portfolio after deployment completes.

The admin page is intentionally not linked from the public site and asks search engines not to index it. That is not a security boundary: actual editing is protected by Pages CMS account permissions. Keep Pages CMS project access and repository write access limited to your own account, and do not invite collaborators. Do not put a password or access token in this static website.

## Changing your details

- Edit the text in `index.html`.
- Change colors, spacing and layout in `styles.css`.
- Replace the pictures in `assets` with your own images, keeping the image filenames the same, or update the image paths in `index.html`.
- After making changes, open **Terminal → New Terminal** in Visual Studio Code and run `git add .`, `git commit -m "Update portfolio"`, and `git push` to update the live site.

If Git asks you to sign in, finish the sign-in in the browser it opens. Never share your password or verification codes in chat.
