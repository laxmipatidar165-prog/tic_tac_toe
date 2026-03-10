function BankAccount(customerName,balance =0) {
    this.customerName = customerName;
    this.accountNo = Date.now();
    this.balance = balance;

}
const RakeshAccount = new BankAccount("Rakesh",1000);
console.log(RakeshAccount);