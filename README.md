# React Task Starter

A small React project for learning by building. It covers:

- Components and JSX
- `useState` for changing data
- Controlled form inputs
- Rendering lists with `.map()`
- Updating and deleting items
- Derived values like active and completed counts
- Simple conditional rendering

## Run It

Use the working npm CLI directly:

```powershell
node "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" install
node "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" run dev
```

Then open the local URL printed in the terminal.

## What To Change First

Try these in order:

1. Change the starter tasks in `src/App.jsx`.
2. Add a new filter called `long` that shows tasks longer than 20 characters.
3. Add localStorage so tasks remain after refresh.
4. Split the task row into its own `TaskItem` component.
