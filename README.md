# Password Strength Checker
 
**Author:** Firstson Noussoukpoe

**Course:** COSC 175, Fall 2026
 
## Project Purpose
 
Many people use weak passwords without knowing why they are weak. This C++ console program checks a password against six rules, gives it a score out of 6, rates it Weak, Medium, or Strong, and tells the user exactly what to improve. It is meant for students and everyday users who want quick feedback on their passwords.
 
## Three Main Features
 
1. **Strength scoring and rating:** Checks length (8+ and 12+ characters), uppercase, lowercase, numbers, and symbols, then gives a score from 0 to 6 and a rating.
2. **Personalized tips:** Lists the specific rules the password is missing so the user knows how to improve it.
3. **Results log:** Saves each result to a file (never the password itself) and can display all past results with totals of Weak, Medium, and Strong.
 
## Course Concepts Used
 
- **Input/output:** `cin`, `getline`, and `cout` for the menu, passwords, and results
- **Selection structures:** `if` / `else if` for the menu and the rating
- **Boolean expressions:** `hasUppercase`, `hasLowercase`, `hasDigit`, `hasSymbol`, and combined conditions such as `!isalnum(c) && !isspace(c)`
- **Repetition structures:** `for` loops to check each character, a `do-while` loop for the menu, and a `while` loop to read the file
- **Functions:** `calculateScore` and `getRating` return values
- **Void functions:** `displayMenu`, `displayResults`, `saveToLog`, and `viewLog`
- **One-dimensional arrays:** `ratingCounts[3]` counts Weak, Medium, and Strong results
- **Strings:** the password and the rating text
- **Sequential access files:** results are appended to and read from `password_log.txt`
 
## Required Files and Where to Place Them
 
| File | Purpose |
|---|---|
| `password_checker.cpp` | The C++ source code (required) |
| `password_log.txt` | Created automatically in the folder where the program is run. You do not need to create it. |
| `website/` | The optional project website (see below) |
 
Keep `password_checker.cpp` in the same folder where you compile and run it, so the log file is created and found in that same folder.
 
## Compile and Run
 
You need a C++ compiler such as g++.
 
**Mac:** If g++ is not installed, open Terminal and run `xcode-select --install`.
 
1. Open a terminal and go to the project folder:
```
cd path/to/project-folder
```
2. Compile:
```
g++ password_checker.cpp -o password_checker
```
3. Run:
```
./password_checker
```
   On Windows, run `password_checker.exe` instead.
 
At the menu, type `1` to check a password, `2` to view past results, or `3` to quit.
 
## Sample Inputs and Expected Results
 
| Password entered | Score | Rating |
|---|---|---|
| `hello` | 1 / 6 | Weak |
| `password123` | 3 / 6 | Medium |
| `Hello123` | 4 / 6 | Medium |
| `MyP@ssw0rd2024!` | 6 / 6 | Strong |
 
Example run for `hello`:
 
```
Enter a password to check: hello
 
--- Results ---
Length (5 characters): Too short (need 8+)
Uppercase letter: No
Lowercase letter: Yes
Number:           No
Symbol:           No
Score: 1 out of 6
Rating: Weak
 
Tips to improve:
 - Use at least 8 characters
 - Add an uppercase letter
 - Add a number
 - Add a symbol like ! @ # $
```
 
Each check adds one line to `password_log.txt` in the format `length score rating`, for example `5 1 Weak`. Choosing option 2 displays every saved line and the totals.
 
## Known Limitations
 
- It does not check for common passwords. `password123` scores Medium even though it is easy to guess.
- It does not detect patterns such as `abc123` or repeated characters.
- Typing a letter instead of a number at the menu can make the menu repeat endlessly. Enter only the numbers 1, 2, or 3.
- Spaces do not count as symbols.
- The log file is stored only on the computer where the program is run.
 
## Sources and Assistance Used
 
- **AI assistance:** Claude (by Anthropic) helped write and test the C++ program and build the website. I reviewed the code and can explain how it works.
- **C++ standard libraries:** `<iostream>`, `<fstream>`, `<string>`, and `<cctype>`
- **Templates and images:** None used.
 
## Website
 
This project includes an optional website with an overview, features, a sample run, code highlights, and an interactive demo that scores passwords with the same six rules.
 
- **Live link:** [paste your GitHub Pages link here]
- **Run locally:** Download the `website` folder and open `index.html` in a web browser. No installation is needed.
- **Files:** `index.html`, `style.css`, `script.js`, `password_checker.cpp`

<img width="1469" height="830" alt="Screenshot 2026-12-08 at 4 26 40 AM" src="https://github.com/user-attachments/assets/bdb38b83-67f3-4b1d-9392-3ede46016e76" />




AI disclosure: Claude (Anthropic) was used to help build the website. I reviewed it and can explain its features.

I am submitting the optional website for the 50-point final exam bonus.
