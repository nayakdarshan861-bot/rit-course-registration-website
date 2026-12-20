# RIT Hassan – Course Registration Website
HTML5 · CSS3 · JavaScript · jQuery · Supabase (static site, works on GitHub Pages)

## 1. Set up Supabase
1. Open your Supabase project (reuse your existing one if it is still valid) > **SQL Editor** > paste and run `database/course_registration.sql`.
2. **Authentication > Users > Add user**: create your admin account (email + password).
3. In SQL Editor run: `insert into public.admins (email) values ('your-admin@email.com');`
4. **Project Settings > API**: copy the Project URL and the **anon / publishable** key into `config.js`.
   Never use the `service_role` key in this project.

## 2. Run in VS Code
Open the folder in VS Code, install the **Live Server** extension, right-click `index.html` > *Open with Live Server*.

## 3. Deploy on GitHub Pages
1. Create a GitHub repository and push this folder (`git init`, `git add .`, `git commit -m "Course portal"`, `git remote add origin <url>`, `git push -u origin main`).
2. Repository **Settings > Pages** > Source: *Deploy from a branch* > `main` / root > Save.
3. In Supabase **Authentication > URL Configuration**, add your GitHub Pages URL as the Site URL.

## Notes
- Edit course data in `js/courses.js` (add the image in `images/`). Course images are generated SVG banners; replace them with photos by saving a file named `<course-id>.jpg` and changing the extension in `js/courses.js`.
- Replace the placeholder phone/email in `contact.html` and `js/main.js` with real college details.
- Student records are only readable by emails listed in the `admins` table (Row Level Security).
