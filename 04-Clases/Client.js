class Client {
    set FirstName(fname) {
        this.firstName = fname;
    }
    get FirstName() {
        return this.firstName;
    }
    set LastName(lname) {
        this.lastName = lname;
    }
    get LastName() {
        return this.lastName;
    }
}
let myclient = new Client();
myclient.FirstName = "Jane";
myclient.LastName = "Doe";
console.log(`Client Name: ${myclient.FirstName} ${myclient.LastName}`);
