# BFHL REST API

A Node.js REST API that processes arrays and returns categorized data including numbers, alphabets, special characters, and various calculations.

## Features

- **POST /bfhl**: Main endpoint that processes array data
- **GET /bfhl**: Health check endpoint
- Categorizes input into odd numbers, even numbers, alphabets, and special characters
- Calculates sum of all numbers
- Creates concatenated string with alternating capitalization
- Proper error handling and validation
- CORS enabled for cross-origin requests


## Logic Explanation

1. **Number Categorization**: Separates odd and even numbers
2. **Alphabet Processing**: Converts all alphabetic strings to uppercase
3. **Special Characters**: Everything that's not a number or alphabet
4. **Sum Calculation**: Adds all numeric values
5. **Concatenation**: 
   - Extracts all individual characters from alphabets
   - Reverses the order
   - Applies alternating capitalization (starting with uppercase)

## Error Handling

- Invalid JSON format
- Missing or invalid `data` field
- Empty arrays
- Server errors
- 404 for unknown routes
