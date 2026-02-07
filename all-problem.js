// problem:1
function newPrice(currentPrice , discount ) {
     if(typeof currentPrice !=='number' ||typeof discount !== 'number' || discount < 0 || discount > 100){
        return 'Invalid'
    }

    let originalPrice = currentPrice * discount;
    let discountPrice = originalPrice / 100;
    let finalPrice = currentPrice - discountPrice;
    return finalPrice.toFixed(3);
}

// problem:2
function validOtp(otp) {
    if(typeof otp !== 'string'){
        return "Invalid";
    }
    if(otp.startsWith("ph-") && otp.length === 8){
        return true;
    } else{
        return false;
    }
}

// problem:3
function finalScore(omr) {
    const { right, wrong, skip } = omr;
    if(typeof right !== 'number' ||
        typeof wrong !== 'number' ||
        typeof skip !== 'number'
    ){
        return 'Invalid'
    }
    if(right + wrong + skip !== 100){
        return 'Invalid'
    }
    let score = (right * 1) + (wrong * - 0.5);
    return Math.round(score)
}

// problem:4
function gonoVote(array) {
    if(!Array.isArray(array)){
        return 'Invalid'
    }

    let haArr = 0;
    let naArr = 0;
    for (const arr of array){
        if(arr === 'ha'){
            haArr ++;
        }
        else if(arr === 'na'){
            naArr ++;
        }
    }

        if(haArr > naArr){
            return true;
        }
        else if(haArr < naArr){
            return false;
        }
        else{
            return 'equal';
        }
    }

// problem:5
function  analyzeText(str) {
        if(typeof str !== 'string' || str.trim() === ""){
            return "Invalid"
        }

    let strings = str.split(" ") 
    let longStr = "";
    for (let string of strings){
        if(string.length > longStr.length){
            longStr = string;
        }
    }
    const token = str.split(" ").join("").length;

    return {
    longwords: longStr,
    token: token
    }
}