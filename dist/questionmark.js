"use strict";
// ? : ternary operator : decision making
// ?? : nullish coalescing  operator : null/undefined
// ?. optional chaining (korle application crash korbe na)
Object.defineProperty(exports, "__esModule", { value: true });
// const userAge = 21
const biyerJonnoEligible = (age) => {
    // if (age >= 21){
    //     console.log("You are eligible");
    // }else{
    //     console.log("You are not eligible");
    // }
    const result = age >= 21 ? "You are eligible" : "You are not eligible";
    console.log(result);
};
biyerJonnoEligible(21);
const userTheme = "Green theme";
const selectedTheme = userTheme ?? "Light theme";
console.log(selectedTheme);
// const isAuthenticated = null;
const isAuthenticated = "";
const resultWithTernary = isAuthenticated ? isAuthenticated : "You are guest !";
const resultWithNulish = isAuthenticated ?? "You are guest !";
console.log({ resultWithTernary }, { resultWithNulish });
// optional chaining 
const user = {
    address: {
        city: 'Dhaka',
        town: 'Banani',
    }
};
const postalCode = user?.address?.postalCode;
console.log(postalCode);
//# sourceMappingURL=questionmark.js.map