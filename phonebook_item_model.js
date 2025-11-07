export class PhoneBookItem {
    constructor(name, phoneNumber, email) {
        this.name = name;
        this.email = email;
        this.phoneNumber = phoneNumber;
    }
    toString() {
        return `Name of User: ${this.name}, Phone Number: ${this.phoneNumber}, Email: ${this.email}`;
    }
    validateEmail() {
        return this.email.includes('@');   // 12344@entert.com
    }
    validatePhoneNumber() {
        const phoneRegex = /^\d{3}-\d{3}-\d{4}$/; // 888-345-3333 - valid, 1234567890 - invalid
        return phoneRegex.test(this.phoneNumber);
    }
    validateName() {
        return this.name.trim().length > 0; // Name should not be empty, spaces are ignored
    }
    validate() {
        return this.validateName() && this.validateEmail() && this.validatePhoneNumber();
    }
  }