const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

const USER_DETAILS = {
    full_name: "mihika_keshkamat",
    birth_date: "17022004",
    email: "mihikakeshkamat17@gmail.com",
    reg_no: "22BCE10909"
};

function processArray(data) {
    const result = {
        odd_numbers: [],
        even_numbers: [],
        alphabets: [],
        special_characters: [],
        sum: 0
    };

    data.forEach(item => {
        if (!isNaN(item) && !isNaN(parseFloat(item))) {
            const num = parseInt(item);
            result.sum += num;
            
            if (num % 2 === 0) {
                result.even_numbers.push(item.toString());
            } else {
                result.odd_numbers.push(item.toString());
            }
        }
        else if (/^[a-zA-Z]+$/.test(item)) {
            result.alphabets.push(item.toUpperCase());
        }
        else {
            result.special_characters.push(item);
        }
    });

    return result;
}

const createConcatString = (alphabets) => {
    let allChars = [];
    alphabets.forEach(word => {
        allChars = allChars.concat(word.split(''));
    });
    allChars.reverse();
    let result = '';
    allChars.forEach((char, index) => {
        if(index%2 === 0){
            result += char.toUpperCase();
        }else{
            result += char.toLowerCase();
        }
    });
    return result;
}

app.get('/bfhl', (req,res) => {
    try{
        res.status(200).json({
            operation_code : 1
        });
    }catch(error){
        res.status(500).json({
            is_success:false,
            error: "Internal server error"
        });
    }
});

app.post('/bfhl', (req, res) => {
    try{
        if(!req.body || !req.body.data || !Array.isArray(req.body.data)){
            return res.status(400).json({
                is_success : false,
                error : "Invalid input. 'data' should be an array."
            });
        }
        const inputData = req.body.data;
        const processed = processArray(inputData);
        const concatString = createConcatString(processed.alphabets);
        const response = {
            is_success : true,
            user_id: `${USER_DETAILS.full_name}_${USER_DETAILS.birth_date}`,
            email: USER_DETAILS.email,
            roll_number: USER_DETAILS.roll_number,
            odd_numbers: processed.odd_numbers,
            even_numbers: processed.even_numbers,
            alphabets: processed.alphabets,
            special_characters: processed.special_characters,
            sum: processed.sum.toString(), 
            concat_string: concatString
        };
        res.status(200).json(response);
    }catch(error){
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success : false,
            error : "Internal Server Error"
        });
    }
});

app.use('*', (req, res) => {
    res.status(404).json({
        is_success: false,
        error: "Route not found"
    });
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app;