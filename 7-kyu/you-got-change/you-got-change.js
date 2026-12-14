function giveChange(amount) {
  const bills = [100, 50, 20, 10, 5, 1];
  const outCome = [];
  
  for (let i = 0; i < bills.length; i++) {
    outCome.push(Math.floor(amount/bills[i]));
    amount %= bills[i];
  }
  
  return outCome.reverse();
  
}