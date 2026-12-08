// Password Strength Checker
// Topics used: input/output, selection, boolean expressions, repetition,
//              functions, void functions, 1D arrays, strings, sequential access files

#include <iostream>
#include <fstream>
#include <string>
#include <cctype>
using namespace std;

const int MIN_LENGTH = 8;
const int GOOD_LENGTH = 12;
const string LOG_FILE = "password_log.txt";

// ---------- Boolean functions: each checks one rule ----------

bool hasUppercase(string pw)
{
    for (int i = 0; i < pw.length(); i++)
    {
        if (isupper(pw[i]))
            return true;
    }
    return false;
}

bool hasLowercase(string pw)
{
    for (int i = 0; i < pw.length(); i++)
    {
        if (islower(pw[i]))
            return true;
    }
    return false;
}

bool hasDigit(string pw)
{
    for (int i = 0; i < pw.length(); i++)
    {
        if (isdigit(pw[i]))
            return true;
    }
    return false;
}

bool hasSymbol(string pw)
{
    for (int i = 0; i < pw.length(); i++)
    {
        // A symbol is anything that is not a letter or a number
        if (!isalnum(pw[i]) && !isspace(pw[i]))
            return true;
    }
    return false;
}

// ---------- Score and rating ----------

// Returns a score from 0 to 6
int calculateScore(string pw)
{
    int score = 0;

    if (pw.length() >= MIN_LENGTH)
        score++;
    if (pw.length() >= GOOD_LENGTH)
        score++;
    if (hasUppercase(pw))
        score++;
    if (hasLowercase(pw))
        score++;
    if (hasDigit(pw))
        score++;
    if (hasSymbol(pw))
        score++;

    return score;
}

string getRating(int score)
{
    if (score <= 2)
        return "Weak";
    else if (score <= 4)
        return "Medium";
    else
        return "Strong";
}

// ---------- Void functions ----------

void displayMenu()
{
    cout << "\n===== Password Strength Checker =====" << endl;
    cout << "1. Check a password" << endl;
    cout << "2. View past results" << endl;
    cout << "3. Quit" << endl;
    cout << "Choose an option: ";
}

void displayResults(string pw, int score)
{
    cout << "\n--- Results ---" << endl;
    cout << "Length (" << pw.length() << " characters): "
         << (pw.length() >= MIN_LENGTH ? "Good" : "Too short (need 8+)") << endl;
    cout << "Uppercase letter: " << (hasUppercase(pw) ? "Yes" : "No") << endl;
    cout << "Lowercase letter: " << (hasLowercase(pw) ? "Yes" : "No") << endl;
    cout << "Number:           " << (hasDigit(pw) ? "Yes" : "No") << endl;
    cout << "Symbol:           " << (hasSymbol(pw) ? "Yes" : "No") << endl;
    cout << "Score: " << score << " out of 6" << endl;
    cout << "Rating: " << getRating(score) << endl;

    // Give tips for anything missing
    if (score < 6)
    {
        cout << "\nTips to improve:" << endl;
        if (pw.length() < MIN_LENGTH)
            cout << " - Use at least 8 characters" << endl;
        else if (pw.length() < GOOD_LENGTH)
            cout << " - Use 12 or more characters for a bonus point" << endl;
        if (!hasUppercase(pw))
            cout << " - Add an uppercase letter" << endl;
        if (!hasLowercase(pw))
            cout << " - Add a lowercase letter" << endl;
        if (!hasDigit(pw))
            cout << " - Add a number" << endl;
        if (!hasSymbol(pw))
            cout << " - Add a symbol like ! @ # $" << endl;
    }
}

// Saves the result to a file (we never save the actual password!)
void saveToLog(int length, int score, string rating)
{
    ofstream outFile(LOG_FILE, ios::app); // ios::app adds to the end of the file

    if (!outFile)
    {
        cout << "Could not open the log file." << endl;
        return;
    }

    outFile << length << " " << score << " " << rating << endl;
    outFile.close();
}

// Reads the log file and shows every past result plus totals
void viewLog()
{
    ifstream inFile(LOG_FILE);

    if (!inFile)
    {
        cout << "\nNo past results yet. Check a password first!" << endl;
        return;
    }

    int ratingCounts[3] = {0, 0, 0}; // index 0 = Weak, 1 = Medium, 2 = Strong
    int length, score;
    string rating;
    int count = 0;

    cout << "\n--- Past Results ---" << endl;
    cout << "Length  Score  Rating" << endl;

    while (inFile >> length >> score >> rating)
    {
        cout << length << "\t" << score << "\t" << rating << endl;
        count++;

        if (rating == "Weak")
            ratingCounts[0]++;
        else if (rating == "Medium")
            ratingCounts[1]++;
        else
            ratingCounts[2]++;
    }
    inFile.close();

    cout << "\nTotal checked: " << count << endl;
    cout << "Weak: " << ratingCounts[0]
         << "  Medium: " << ratingCounts[1]
         << "  Strong: " << ratingCounts[2] << endl;
}

// ---------- Main ----------

int main()
{
    int choice;
    string password;

    do
    {
        displayMenu();
        cin >> choice;
        cin.ignore(1000, '\n'); // clear the leftover newline

        if (choice == 1)
        {
            cout << "\nEnter a password to check: ";
            getline(cin, password);

            if (password.length() == 0)
            {
                cout << "You didn't enter anything." << endl;
            }
            else
            {
                int score = calculateScore(password);
                string rating = getRating(score);

                displayResults(password, score);
                saveToLog(password.length(), score, rating);
            }
        }
        else if (choice == 2)
        {
            viewLog();
        }
        else if (choice == 3)
        {
            cout << "\nGoodbye!" << endl;
        }
        else
        {
            cout << "\nInvalid choice. Please enter 1, 2, or 3." << endl;
        }

    } while (choice != 3);

    return 0;
}
