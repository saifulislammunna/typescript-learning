// object destructuring
// array destructuring


const user = {
    id : 123,
    name: {
        firstName:'Mezbaul',
        middleName:'Abedin',
        lastName: "Forhan",
    },
    gender: "male",
    favouriteColor: "black",

};

// const myFavouriteColor = user.favouriteColor;
// const myMiddleName = user.name.middleName

// const {favouriteColor: myFavouriteColor} = user;
// console.log(myFavouriteColor);

const {favouriteColor, name : {middleName : myMiddleName}} = user;
// console.log(myMiddleName)


const friends = ['karim', 'Rahim', 'Mahim']

// const myBestFriend = friends[1]
const [, ,myBestFriend] = friends
console.log(myBestFriend);