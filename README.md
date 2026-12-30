# MASAR

A small course-academy website, built as my Web course project at Mansoura University. Front-end only: no backend, no build step, no libraries.

**Live:** https://zeyadelkhazragi.github.io/MASAR/

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Home: intro, and links to the main sections |
| `courses.html` | Course table (5 courses with level and duration) plus the featured courses |
| `gallery.html` | Image gallery |
| `about.html` | What MASAR is and what a student gets |
| `register.html` | Student registration form |
| `registry.html` | Registered students, with sorting and delete |
| `login.html` | Sign-in check against the registered students |
| `contact.html` | Contact form |

## JavaScript

Everything is in `js/script.js`, plain JavaScript, no libraries:

- **Register** — checks the name, the email format, password length (6+), that a course is chosen, and that the email is not already registered. A course can be pre-selected from the link: `register.html?course=WEB110`.
- **Registry** — builds the table from the saved students, shows the total, sorts by course (A-Z / Z-A), deletes a student by email.
- **Login** — finds the email in the saved students and checks the password.
- **Contact** — checks the name, the email format and the message before showing the confirmation.

Students are saved in `localStorage` under the key `masar_students`.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Styles are in `css/style.css`, images in `images/`.

## Note

This is a front-end practice project, not a real system: the data lives in the browser's `localStorage`, so it is per-browser and can be cleared at any time, and passwords are stored in plain text.

The code was generated with Claude under my direction. I assembled it, tested it, studied it line by line, and defended it in the course.
