export class PhoneBookItemView {
    constructor(phoneBookItem) {
        this.phoneBookItem = phoneBookItem; // instance of PhoneBookItem
    }
    render() {
        return `<div class="phonebook-item">
                    <h2>${this.phoneBookItem.name}</h2> 
                    <p>Phone: ${this.phoneBookItem.phoneNumber}</p>
                    <p>Email: ${this.phoneBookItem.email}</p>
                </div>`;
    }
  }