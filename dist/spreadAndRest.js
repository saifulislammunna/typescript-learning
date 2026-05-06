"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// spread operator 
// In array spread operator use
const friends = ['Rahim', 'Karim'];
const schoolFriends = ['pintu', 'chintu', 'bulbul'];
const collegeFriends = ['Mr. Smart', "Mr. very very smart"];
// const friends = ['Rahim', 'Karim',['pintu','chintu','bulbul']];
friends.push(...schoolFriends);
friends.push(...collegeFriends);
console.log(friends);
const user = { name: 'Mezba', phonenumber: "0170000000" };
const otherInfo = { hobby: 'outing', favouriteColour: 'Black' };
const userInfo = { ...user, ...otherInfo };
console.log(userInfo);
// rest operator
// const sendInvite = (friend1: string,friend2: string, friend3: string) =>{
//     // console.log(`send Invitation to ${friend1}`);
//     // console.log(`send Invitation to ${friend2}`);
//     // console.log(`send Invitation to ${friend3}`);
// }
const sendInvite = (...friends) => {
    friends.forEach((friend) => console.log(`Send invitation to ${friend}`));
};
sendInvite('pintu', 'cinthu', 'bulbul', 'chulbul', 'mezba');
//# sourceMappingURL=spreadAndRest.js.map