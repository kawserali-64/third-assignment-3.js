function newPrice(currentPrice , discount ) {
     if(typeof currentPrice !=='number' ||typeof discount !== 'number' || discount < 0 || discount > 100){
        return 'Invalid'
    }

    let originalPrice = currentPrice * discount;
    let discountPrice = originalPrice / 100;
    let finalPrice = currentPrice - discountPrice;
    return finalPrice.toFixed(3);
}


const output= newPrice("1000", 10);
console.log(output);