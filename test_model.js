import {PhoneBookItem} from './phonebook_item_model.js';
import {PhoneBook} from './phonebook_model.js';

const phoneBookItem1 = new PhoneBookItem('Alice', '123-456-2890', 'alice@server.com');
const phoneBookItem2 = new PhoneBookItem('Bob', '987-654-3210', 'bob@server.com');
const phoneBookItem3 = new PhoneBookItem('Alice', '444-555-6666', 'alice@server.com');

//console.log(phoneBookItem.toString());

/*
console.log('Is email valid?', phoneBookItem.validateEmail());
console.log('Is phone number valid?', phoneBookItem.validatePhoneNumber());
console.log('Is name valid?', phoneBookItem.validateName());
console.log('Is overall data valid?', phoneBookItem.validate());  
*/

const phoneBook = new PhoneBook();
phoneBook.addItem(phoneBookItem1);
phoneBook.addItem(phoneBookItem2);
phoneBook.addItem(phoneBookItem3);
console.log(phoneBook.toString());

/*
phoneBook.deleteItem(0);
console.log('After deleting first item:');
console.log(phoneBook.toString());  
phoneBook.deleteItem(0);
console.log('After deleting first item:');
console.log(phoneBook.toString()); 
phoneBook.deleteItem(0);
console.log('After deleting first item:');
console.log(phoneBook.toString()); 
*/

const results = phoneBook.findItemByName('Alice');
console.log('Search results for name "Alice":');
for (const item of results) {
    console.log(item.toString());
}