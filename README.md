# React API Integration Skill 11

This project demonstrates:

- Fetching local JSON data using `fetch()`
- Fetching remote user data from JSONPlaceholder
- Fetching fake API posts using `axios`
- Navigation with `react-router-dom`
- Filtering fake API posts by `userId`
- Basic responsive CSS styling

## Run the project

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

## Project Structure

- `public/users.json` - local user data
- `src/components/Dashboard.jsx` - home page with navigation
- `src/components/LocalUserList.jsx` - local JSON fetch example
- `src/components/UserList.jsx` - JSONPlaceholder users example
- `src/components/FakePostList.jsx` - axios fake API example with filter and refresh
- `src/App.jsx` - route configuration
- `src/styles.css` - app styling
