# Contributing to Campus Hub

Thank you for contributing! This guide takes you from zero to a merged Pull Request.

## The rules

1. **Get assigned first.** Comment "I would like to work on this" on an issue and wait until it is assigned to you.
2. **One issue at a time** per person.
3. **Edit only your own file** in the `js/` folder. Do not change `index.html`, `css/style.css` or another student's file.
4. **Use the ids that are already in `index.html`.** Do not add or rename ids.
5. **Test in the browser** before you open a Pull Request. Check the console (F12) for errors.
6. Be kind in comments and reviews.

## Step by step

### 1. Fork the repository
Click **Fork** at the top right of this repository page. This makes your own copy under your GitHub account.

### 2. Clone your fork
Replace `YOUR-USERNAME` with your GitHub username:

```bash
git clone https://github.com/YOUR-USERNAME/campus-hub.git
cd campus-hub
```

### 3. Connect the original repository (called upstream)

```bash
git remote add upstream https://github.com/souvikroy-upgradsot/campus-hub.git
git remote -v
```

### 4. Create a branch for your issue
Use a short name that describes the feature:

```bash
git checkout -b feature/light-bulb
```

### 5. Write your code
Open your file in `js/`. The steps for your feature are written at the top of the file. Write your code below the line `// Write your code below this line`.

Test with **Live Server** (right click `index.html`, then Open with Live Server). Open the console with F12 and make sure there are no red errors.

### 6. Commit your work

```bash
git status
git add js/bulb.js
git commit -m "Add light bulb toggle (#1)"
```

Only add your own file. If `git status` shows other files changed, do not add them.

### 7. Get the latest changes before pushing

```bash
git pull upstream main
```

### 8. Push your branch to your fork

```bash
git push origin feature/light-bulb
```

### 9. Open a Pull Request
1. Go to your fork on GitHub. Click **Compare & pull request**.
2. Make sure the base repository is `souvikroy-upgradsot/campus-hub` and the base branch is `main`.
3. Fill in the template. Write `Closes #1` (your issue number) so the issue closes automatically when merged.
4. Add a screenshot or a short screen recording of your feature working.
5. Click **Create pull request**.

### 10. Respond to review comments
The reviewer may ask for changes. Make them on the same branch, then:

```bash
git add js/bulb.js
git commit -m "Fix review comments"
git push origin feature/light-bulb
```

The Pull Request updates automatically. When it is approved, it is merged and your feature goes live.

## Code style

- Use `const` by default and `let` only when the value changes.
- Use clear names: `bulbBtn`, not `b`.
- Use `textContent` (not `innerHTML`) for text.
- Use `classList` instead of changing many styles in JavaScript. The classes you need are already in `style.css` (search for "JS CLASS").
- Remove `console.log` lines that you used only for testing.

## Need help?

Comment on your issue with what you tried and the error message you see. Someone will help you.
