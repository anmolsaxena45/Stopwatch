# React Stopwatch

This repository contains a lightweight React application that implements a functional stopwatch using React hooks.  
The app demonstrates how to manage intervals with `useRef` and state updates with `useState`, providing a clean example of timer control in React.

---

## Features
- Start, Stop, and Reset controls for the stopwatch
- Accurate time tracking with `setInterval` and `clearInterval`
- React Hooks:
  - `useState` for managing elapsed time
  - `useRef` for storing the interval ID safely across renders
- Prevents multiple overlapping intervals by checking `timeRef.current`
- Simple, responsive UI styled with `App.css`

---

## Tech Stack
- [React](https://react.dev/) (functional components + hooks)
- CSS for styling the User Interface
