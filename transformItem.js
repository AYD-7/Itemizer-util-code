export default function itemizer (item) {

    // Destructuring the Object to unpack the values in the object and assign to new variables
    const {internalCode, createdAt, updatedAt, price, discount, category: {type, taxRate}, ...rest} = item;

    let discountedPrice; // Declaration without initializing

    // Calculating discount if it's available
    if (discount === true) {
        discountedPrice = price - (price * 15) / 100; // 15% discount
    } else {
        discountedPrice = price;
    }

    // Adding Tinubu's tax rate and returning a final price 
    const taxAmount = (discountedPrice * (taxRate / 100).toFixed(2)); // Rounding amount to two decimal places
    const finalPrice = discountedPrice + taxAmount;

    // Returning transformed values, other values except internalCode, createdAt, updatedAt keys
    return {
        ...rest,
        type,
        discountedPrice,
        taxAmount,
        finalPrice,
        
    }

}