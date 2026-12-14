function giveChange(amount) {
  const bills = [1, 5, 10, 20, 50, 100];
  const outCome = [];
  
  for (let i = bills.length-1; i > -1; i--) {
    outCome[i] = Math.floor(amount/bills[i]);
    amount %= bills[i];
  }
  
  return outCome;
  
}
​
console.log(giveChange(365));
​
​