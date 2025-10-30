class Client {
  private firstName: string;
  private lastName: string;

  set FirstName(fname: string) {
    this.firstName = fname;
  }
  get FirstName(): string {
    return this.firstName;
  }
  set LastName(lname: string) {
    this.lastName = lname;
  }
  get LastName(): string {
    return this.lastName;
  }
}

let myclient = new Client();

myclient.FirstName = "Jane";
myclient.LastName = "Doe";
console.log(`Client Name: ${myclient.FirstName} ${myclient.LastName}`);
