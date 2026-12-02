# Sample Todo App

Small React + Vite app for testing frontend observability tools.

## Run

    npm install
    npm run dev      # http://localhost:5173

## Pages

- `/` Home – summary
- `/todos` – list, quick-add, filter, toggle, delete
- `/todos/new`, `/todos/:id/edit` – create/edit form
- `/contact` – form with validation and a simulated async submit
- `/debug` – buttons that generate console logs, uncaught errors, promise
  rejections, a React render crash, failed/slow fetches, and a long task

Todos persist in `localStorage`. Add your observability SDK init in `src/main.jsx`.
