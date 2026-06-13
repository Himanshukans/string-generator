# Random String Generator

A simple React application that generates random strings based on user-selected character types and length.

## Features

* Generate random strings instantly
* Customize string length
* Include:

  * Uppercase letters (A-Z)
  * Lowercase letters (a-z)
  * Numbers (0-9)
* Copy generated string to clipboard
* Auto-generate string when settings change
* Responsive and clean user interface

## Built With

* React.js
* Tailwind CSS
* JavaScript
* Vite

## React Hooks Used

### useState

Used for managing:

* String length
* Generated string
* Character type options
* Copy button state

### useCallback

Used to memoize the string generation function and avoid unnecessary re-creation on every render.

### useEffect

Used to automatically generate a new string whenever the selected options or length change.

## How It Works

1. Select the desired string length.
2. Choose which character types to include.
3. Click the **Generate** button.
4. Copy the generated string using the **Copy** button.


## Author
Himanshu Kansotia ([https://github.com/Himanshukans](https://github.com/Himanshukans))
