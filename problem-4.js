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

const output = gonoVote("ha, na");
console.log(output);