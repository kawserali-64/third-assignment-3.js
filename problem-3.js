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
console.log(finalScore());


