# Sports Website - Phase 2

## Project Description

This is a sports website built with React. It is the Phase 2 version of our Phase 1 HTML/CSS project.

The website includes 5 pages:
- **Home** - welcome page with background image
- **Sports** - cards showing different sports
- **Trivia** - sports questions with answers
- **Table** - two tables (Table 1 with sport details, Table 2 where you can add rows with hover info)
- **Register** - registration form with name, email, password, gender, and sports interests

The site is responsive and works on desktop and mobile.

**Designer:** Nermine tehfe

## Technologies Used

- React
- React Router
- Bootstrap (for form styling)
- CSS

## Setup Instructions

1. Clone the repository:
   ```bash
   git clone <your-github-repo-link>
   cd Phase2
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the project:
   ```bash
   npm start
   ```

4. Open the browser at:
   ```
   http://localhost:3000
   ```

5. To build for production:
   ```bash
   npm run build
   ```

## Project Structure

```
src/
  App.js                 - Home page + routing
  style.css              - main styles
  table2Logic.js         - logic for adding Table 2 rows
  components/
    Header.js
    Footer.js
    pages/
      Sports.js
      Trivia.js
      Table.js
      Register.js
    images/
      home.jpeg
      sports/
```

## Screenshots of the UI

Add your screenshots in a `screenshots` folder and replace the paths below.

### Home Page
![Home Page](screenshots/home.png)

### Sports Page
![Sports Page](screenshots/sports.png)

### Trivia Page
![Trivia Page](screenshots/trivia.png)

### Table Page
![Table Page](screenshots/table.png)

### Register Page
![Register Page](screenshots/register.png)

## GitHub Link

Repository: `<add-your-github-link-here>`

## Deployment Link

Live site: `<add-your-deployment-link-here>`
