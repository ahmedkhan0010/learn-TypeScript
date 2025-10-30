var Customer = /** @class */ (function () {
    function Customer(fname, lname) {
        this.firstName = fname;
        this.lastName = lname;
    }
    return Customer;
}());
var customer = new Customer("John", "Doe");
console.log("Customer Name: ".concat(customer.firstName, " ").concat(customer.lastName));
