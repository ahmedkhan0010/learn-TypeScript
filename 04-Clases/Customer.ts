class Customer {
  firstName: string;
  lastName: string;

  constructor(fname: string, lname: string) {
    this.firstName = fname;
    this.lastName = lname;
  }
}

let mycustomer = new Customer("John", "Doe");

console.log(`Customer Name: ${customer.firstName} ${customer.lastName}`);
