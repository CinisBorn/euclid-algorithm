/*
* Euclid Algorithm gets the greatest common divisor. 
* 
* The algorithm will get the remainder of two integers, considering M >= N, until it reach zero. The 
* last integer before of zero, is the answer.
*/

function euclidAlgorithm(m: number, n: number) {
  while (n != 0) {
    let rest = m % n;
    
    m = n;
    n = rest; 
  };
  
  return m;
}

console.log(euclidAlgorithm(1989, 1590));