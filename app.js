const deafaultNumber = +prompt('Enter The Default Number:')

if (deafaultNumber % 2 === 0) {
    console.log('This Number Is Even')
} else if (isNaN(deafaultNumber)) {
    console.log('This Number Is Not Correct');
} else {
    console.log('This Number Is Odd')
}