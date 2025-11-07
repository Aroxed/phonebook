export class PhoneBook {
    constructor() {
        this.items = [];
    }
    
    addItem(item) {
        this.items.push(item); // item is an instance of PhoneBookItem
    }

    deleteItem(index) {
        if (index >= 0 && index < this.items.length) {
            this.items.splice(index, 1); // delete item at specified index
        } 
    }

    findItemByName(name) {
        let results = [];
        for (const item of this.items) {
            if (item.name === name) {
                results.push(item);
            }
        }
        return results;
    }

    toString() {
       let result = 'Phone Book Entries:\n';
       let hasItems = this.items.length > 0;
       if (!hasItems) {
           return result + 'No entries found.\n';
       }
       for (const item of this.items) {
           result += item.toString() + '\n';
       }  
       return result;
    }
}