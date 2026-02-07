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

const output = analyzeText("A quick brown fox")
console.log(output);
