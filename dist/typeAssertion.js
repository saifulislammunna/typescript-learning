"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let anything;
// anything.
// anything = 222
anything = 'Mezba';
// (anything as number).
// (anything as string).
const kgToGMConverter = (input) => {
    if (typeof input === "number") {
        return input * 1000;
    }
    else if (typeof input === "string") {
        const [value] = input.split(" ");
        return `Converted output is: ${Number(value) * 1000}`;
    }
};
const result1 = kgToGMConverter(2);
// result1.
console.log({ result1 });
const result2 = kgToGMConverter("2 kg");
// result2.
console.log({ result2 });
try {
}
catch (err) {
    console.log(err.meesage);
}
//# sourceMappingURL=typeAssertion.js.map