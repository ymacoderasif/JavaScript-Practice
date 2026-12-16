/*                                                                              ============== All The Best ===================                                                  */








/*
========================================================
Q1.  
Ek function banao jo console me print kare:  
Hello JavaScript  
Function ko call bhi karo. 
========================================================
*/
function print(){
    console.log("Hello JavaScript ");   
}
print();








/*
====================================================
Q2.  
Ek function banao jo kisi naam ko print kare.  
Example:  
greet("Asif");

Output:  
Hello Asif  
====================================================
*/
let personName = prompt("Enter your Name");
function namePrint(){
    console.log("Hello",personName);
}
namePrint();









/*
===================================================================
Q3.  
Ek function banao jo 2 numbers ka sum print kare.  
Example: add(10, 
20); Output:  
30 
===================================================================
*/
function sumNumber(firstNumber,secondNumber){
    console.log("Two Number Of Sum :-",firstNumber + secondNumber);
}
sumNumber(10,20);








/*
===================================================================
Q4.  
Ek function banao jo check kare number even hai ya odd.  
Example:  
checkEvenOdd(7);  
Output:  
Odd 
===================================================================
*/
function checkEvenOdd(checkNumber){
    if(checkNumber % 2 === 0){
        console.log("Even");
    }else{
        console.log("Odd");
        
    }
}
checkEvenOdd(9);








/*
=================================================================
Q5.  
Ek function banao jo kisi number ka square print kare.  
Example: square(5); 
Output: 25
=================================================================
*/
function square(squareNumber){
    console.log(squareNumber * squareNumber);
}
square(5);








/*
==========================================================================
Q6.  
Ek function banao jo 3 numbers me se largest number print kare.  
Example:  
largest(10, 25, 18); 
Output:  
25 
==========================================================================
*/
function largest(largestFirst,largestSecond,largestThird){
    if(largestFirst > largestSecond && largestFirst > largestThird){
        console.log(largestFirst);
    }else if(largestSecond > largestFirst && largestSecond > largestThird){
        console.log(largestSecond);
    }else{
        console.log(largestThird);
        
    }
}
largest(10,25,20);








/*
======================================================================================
Q7.  
Ek function banao jo kisi number ka multiplication table print kare.  
Example: table(7); 
Output:  
7 x 1 = 7  
...  
7 x 10 = 70 
======================================================================================
*/
function table(tableNumber){
    for(let i = 1;i <= 10;i++){
        console.log(`${tableNumber} * ${i} = ${tableNumber * i}`);
    }
}
table(10)








/*
================================================================
Q8.  
Ek function banao jo 1 se n tak ka sum nikale.  
Example: sumTillN(5); 
Output:  
15  
Kyuki:  
1 + 2 + 3 + 4 + 5 = 15 
================================================================
*/
function sumTillN(sumLimit){
    let total = 0;
    for(let i = 1;i <= sumLimit;i++){
        total = total + i;
    }
    console.log(total);
}
sumTillN(5)








/*
============================================================================
Q9.  
Ek function banao jo count kare ki 1 se n tak kitne even numbers 
hain.  
Example:  
countEven(10); 

Output:  
5 
============================================================================
*/
function countEven(evenLimit){
    let evenCount = 0;
    for(let i = 1;i <= evenLimit;i++){
        if(i % 2 === 0){
            evenCount = evenCount + 1;
        }
    }
    console.log(evenCount);
    
}
countEven(50);








/*
==========================================================
Q10.  
Ek function banao jo factorial nikale.  
Example:  
factorial(5); 

Output:  
120 
==========================================================
*/
function factorial(factorialNumber){
    let factorialResult = 1;
    for(let i = 1; i <= factorialNumber;i++){
        factorialResult = factorialResult * i;
    }
    console.log(factorialResult);
    
}
factorial(5);








/*
=================================================================
Q11.  
Ek function banao jo check kare leap year hai ya nahi.  
Example:  
checkLeapYear(2000); 

Output:  
Leap Year 
=================================================================
*/
function checkLeapYear(leapYear){
    if(leapYear % 400 === 0){
        console.log("Leap year");
    }else if(leapYear % 100 === 0){
        console.log("Not Leap Year");
    }else if(leapYear % 4 === 0){
        console.log("Leap year");
    }else{
        console.log("Not Leap Year");

    }
}
checkLeapYear(2000)








/*
=================================================================
Q12.  
Ek function banao jo FizzBuzz print kare 1 se n tak.  
Example: fizzBuzz(20); 
=================================================================
*/
function fizzBuzz(fizzBuzzLimit){
    for(let i = 1;i <= fizzBuzzLimit;i++){
        if(i % 3 === 0 && i % 5 === 0){
            console.log("FizzBuzz");
        }else if(i % 3 === 0){
            console.log("Fizz");
        }else if(i % 5 === 0){
            console.log("Buzz");
        }
        else{
            console.log(i);
            
        }

    }
}
fizzBuzz(20)








/*
====================================================================
Q13.  
Ek function banao jo kisi number ke saare factors print kare.  
Example: factors(12); 
Output:  
1 2 3 4 6 12 
====================================================================
*/
function factors(factorNumber){
    for(let i = 1; i <= factorNumber;i++){
        if(factorNumber % i === 0){
            console.log(i);   
        }
    }
}
factors(12);








/*
==========================================================
Q14.  
Ek function banao jo number reverse kare.  
Example:  
reverseNumber(1234); Output:  
4321  
==========================================================
*/
function reverseNumber(reverseValue){
    let reverseResult = 0;
    while(reverseValue > 0){
        let lastDigit = reverseValue % 10;
        reverseResult = reverseResult * 10 + lastDigit;
        reverseValue = Math.floor(reverseValue / 10);
    }
    console.log(reverseResult);
}
reverseNumber(1234);








/*
===========================================================================
Q15.  
Ek function banao jo check kare number palindrome hai ya nahi.  
Example:  
isPalindrome(121); Output:  
Palindrome 
===========================================================================
*/
function isPalindrome(palindromeNumber){
    let palindromeReverse = 0;
    let originalPalindrome = palindromeNumber;
    while(palindromeNumber > 0){
        let palindromeDigit = palindromeNumber % 10;
        palindromeReverse = palindromeReverse * 10 + palindromeDigit;
        palindromeNumber = Math.floor(palindromeNumber / 10);
    }
    if(palindromeReverse === originalPalindrome){
        console.log("Palindrome");
    }else{
        console.log("Not a Palindrome");
    }
  
    
}
isPalindrome(121);








/*
======================================================================
Q16.  
Function banao jo kisi number ke digits ka sum nikale.  
Example:  
digitSum(1234) Output:  
10 
======================================================================
*/
function digitSum(digitNumber){
    let sumDigits = 0;
    while(digitNumber > 0){
        let digit = digitNumber % 10;
        sumDigits = sumDigits + digit;
        digitNumber = Math.floor(digitNumber / 10);
    }
    console.log(sumDigits);
    
}
digitSum(1234);








/*
======================================================================
Q17.  
Function banao jo kisi number me total digits count kare.  
Example:  
countDigits(98765) 
Output:  
5 
======================================================================
*/
function countDigits(digitCountNumber){
    let totalDigits = 0;
    while(digitCountNumber > 0){
        totalDigits = totalDigits + 1;
        digitCountNumber = Math.floor(digitCountNumber / 10);
    }
    console.log(totalDigits);
    
}
countDigits(123456);








/*
====================================================================
Q18.  
Function banao jo 2 numbers ke beech ka sum return kare.  
Example:  
sumRange(5, 10) 
Output:  
45  
====================================================================
*/
function sumRange(rangeStart,rangeEnd){
    let rangeSum = 0;
    for(let i = rangeStart;i <= rangeEnd; i++){
        rangeSum = rangeSum + i;
    }
    return rangeSum;
}
sumRange(5,10);








/*
===========================================================================
Q19.  
Function banao jo kisi number ke saare multiples print kare jo 100 
se chhote hon.  
Example: multiples(7)  
===========================================================================
*/
function multiples(multipleNumber){
    for(let i = 1;multipleNumber * i < 100;i++){
        console.log(`${multipleNumber * i}`);   
    }
}
multiples(6);








/*
============================================================
Q20.  
Function banao jo check kare:  
• even hai   
• aur 5 se divisible hai  To print:  
Special Number Otherwise:  
Normal Number 
============================================================
*/
function checkSpecialNumber(specialNumber){
    if(specialNumber % 2 === 0 && specialNumber % 5 === 0){
        console.log("Special Number");
    }else{
        console.log("Normal Number");
    }
}
checkSpecialNumber(10);








/*
==========================================================================
Q21.  
Function banao jo kisi number ke saare odd factors print kare.  
Example:  
oddFactors(45) 
==========================================================================
*/
function oddFactors(oddFactorNumber){
    for(let i = 1;i <= oddFactorNumber;i++){
        if(oddFactorNumber % i === 0 && i % 2 === 1){
            console.log(i);
            
        }
    }
}
oddFactors(45);









/*
==============================================================================
Q22.  
Function banao jo 1 se n tak sabhi odd numbers ka sum return kare.  
==============================================================================
*/
function sumOddNumbers(oddNumberLimit){
    let oddNumber = 0;
    for(let i = 1; i <= oddNumberLimit;i++){
        if(i % 2 === 1){
            oddNumber = oddNumber + i;
        }
    }
    console.log(oddNumber);   
}
sumOddNumbers(10);








/*
==========================================================================
Q23.  
Function banao jo count kare ki 1 se n tak kitne numbers:  
• 3 se divisible hain   
• aur 2 se divisible nahi hain  
==========================================================================
*/
function countNumbers(numberLimit){
    let divisibleCount = 0;
    for(let i = 1;i <= numberLimit;i++){
        if(i % 3 === 0 && !(i % 2 === 0)){
            divisibleCount = divisibleCount + 1;            
        }
    }
    console.log(divisibleCount);
}
countNumbers(20);








/*
=================================================================================
Q24. Power Calculate
Question
Function banao jo kisi number ki power calculate karke print kare.
=================================================================================
*/
function powerNumber(powerBase,powerExponent){
    let totalPower = 1;
    for(let i = 1;i <= powerExponent;i++){
        totalPower = totalPower * powerBase;
    }
    console.log(totalPower);
    
}
powerNumber(2,5);








/*
=========================================================================================================
Q25. Even Number Counter Function
Question:
Function banao jo 1 se n tak ke numbers me se kitne Even Numbers hain, unka count print kare.
=========================================================================================================
*/
function evenCounter(evenNumberList){
    let evenNumber = 0;
    for(let i = 1;i <= evenNumberList;i++){
        if(i % 2 === 0){
            evenNumber = evenNumber + 1;
        }
    }
    console.log(evenNumber);
    
}
evenCounter(10);








/*
=================================================================================
Q26.  
Function banao jo kisi number ka largest factor (khud number ko 
chhodkar) return kare.  
Example:  
largestFactor(20) Output:  
10 
=================================================================================
*/
function largestFactor(numberToFactor){
    let candidateFactor = 0;
    for(let i = 1;i <= numberToFactor;i++){
        if(numberToFactor % i === 0){
            candidateFactor = i; 
        }
    }
    console.log(candidateFactor);
    
}
largestFactor(20);








/*
======================================================================
Q27.  
Function banao jo 1 se n tak sabse bada odd number return kare.  
======================================================================
*/
function largestOddNumber(numberToCheck){
    let currentOddNumber = 0;
    for(let i = 1;i <= numberToCheck;i++){
        if(i % 2 === 1){
            currentOddNumber = i;
        }
    }
    console.log(currentOddNumber);
    
}
largestOddNumber(20);








/*
====================================================================
Q28.  
Function banao jo kisi number ke digits ka product nikale.  
Example:  
234  
Output:  
24 
====================================================================
*/
function digitProduct(numberToMultiply){
    let productResult = 1;
    while(numberToMultiply > 0){
        let currentDigit = numberToMultiply % 10;
        productResult = productResult * currentDigit;
        numberToMultiply = Math.floor(numberToMultiply / 10);
    }
    return productResult;
}
console.log(digitProduct(234));








/*
========================================================================
Q29.  
Function banao jo check kare number Armstrong hai ya nahi.  
Example:  
153  
========================================================================
*/
function isArmstrongNumber(numberValue){
    let originalNumber = numberValue;
    let armstrongSum = 0;
    let digitLength = String(numberValue).length;
    while(numberValue > 0){
        let digitValue = numberValue % 10;
        armstrongSum = armstrongSum + digitValue ** digitLength;
        numberValue = Math.floor(numberValue / 10);
    }
    if(armstrongSum === originalNumber){
        return true;
    }else{
        return false;
    }
}
console.log(isArmstrongNumber(153));








/*
=================================================================================
Q30.
Function banao jo kisi number ka multiplication table print kare aur 
har result ke saath Even/Odd bhi print kare.
=================================================================================
*/
function printTable(multiplicationNumber){
    for(let i = 1;i <= 10;i++){
        if(i % 2 === 0){
            console.log(`${multiplicationNumber} * ${i} = ${multiplicationNumber * i} --> Even`);
        }else{
            console.log(`${multiplicationNumber} * ${i} = ${multiplicationNumber * i} --> Odd`);
        }     
    }
}
printTable(3);








/*
====================================================================
Q31.  
Function banao jo count kare ki 1 se n tak kitne prime numbers 
hain.  
====================================================================
*/
function printPrimeNumbers(n) {
    for (let currentNumber = 2; currentNumber <= n; currentNumber++) {
        let isPrime = true;

        for (let divisor = 2; divisor < currentNumber; divisor++) {
            if (currentNumber % divisor === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            console.log(currentNumber);
        }
    }
}
printPrimeNumbers(20);








/*
==================================================================================
Q32 Function banao jo do numbers ke beech un numbers ka sum return kare
jo 4 se divisible hon, lekin 6 se divisible na hon.
==================================================================================
*/
function specialSum(rangeFrom,rangeTo){
    let eligibleTotal = 0;
    for(let currentValue = rangeFrom;currentValue <= rangeTo;currentValue++){
        if(currentValue % 4 === 0 && currentValue % 6 !== 0){
            eligibleTotal = eligibleTotal + currentValue;
        }
        
    }
    return eligibleTotal;
}
console.log(specialSum(10,30));








/*
=============================================================================
Q33.  
Function banao jo 3 numbers me se second largest number return 
kare.  
Example: 10, 
50, 30 
Output: 30 
=============================================================================
*/
function locateRunnerUp(candidateOne, candidateTwo, candidateThree) {
    let middleValue;
    if ((candidateOne > candidateTwo && candidateOne < candidateThree) || (candidateOne < candidateTwo && candidateOne > candidateThree)) {
        middleValue = candidateOne;
    } else if ((candidateTwo > candidateOne && candidateTwo < candidateThree) || (candidateTwo < candidateOne && candidateTwo > candidateThree)) {
        middleValue = candidateTwo;
    } else {
        middleValue = candidateThree;
    }
    return middleValue;

}
console.log(locateRunnerUp(10, 50, 30));









/*
===================================================
Q34.  
Function banao jo 1 se n tak:  
• 3 → Fizz   
• 5 → Buzz   
• 7 → Pop   
Multiple conditions bhi handle kare. 
===================================================
*/
function showFizzBuzzPop(upperLimit){
    for(let sequenceNumber = 1;sequenceNumber <= upperLimit;sequenceNumber++){
        if((sequenceNumber % 3 === 0 && sequenceNumber % 5 === 0 )&&(sequenceNumber % 7 === 0)){
            console.log("FizzBuzzPop");
        }else if(sequenceNumber % 3 === 0 && sequenceNumber % 5 === 0){
            console.log("FizzBuzz");  
        }else if(sequenceNumber % 3 === 0 && sequenceNumber % 7 === 0){
            console.log("FizzPop");
        }else if(sequenceNumber % 5 === 0 && sequenceNumber % 7 === 0){
            console.log("BuzzPop");
        }else if(sequenceNumber % 3 === 0){
            console.log("Fizz");
        }else  if(sequenceNumber % 5 === 0){
            console.log("Buzz");
        }else if(sequenceNumber % 7 === 0){
            console.log("Pop");
        }else{
            console.log(sequenceNumber);
            
        }
        
    }
}
showFizzBuzzPop(20);








/*
===========================================================================
Q35.  
Function banao jo kisi number ke factors count kare aur bataye:  
Prime  
Ya  
Not Prime 
===========================================================================
*/
function judgeFactorType(targetNumber){
    let divisorCount = 0;
    for(let divisorStep = 1; divisorStep <= targetNumber ;divisorStep++){
        if(targetNumber % divisorStep === 0){
            divisorCount = divisorCount + 1;
        }
    }
    if(divisorCount === 2){
        console.log("Prime");
    }else{
        console.log("Not Prime");
        
    }
}
judgeFactorType(2);







/*
=========================================================================
Questions Q36.  
Function banao jo kisi number ka factorial nikale without using 
multiplication operator (*). 
=========================================================================
*/
function calculateFactorialWithoutMultiply(factorialLimit){
    let factorialAnswer = 1;
    let additionTotal = 0;
    for(let factorIndex = 2;factorIndex <= factorialLimit;factorIndex++){
        additionTotal = 0;
        for(let repeatCounter = 1;repeatCounter <= factorIndex;repeatCounter++){
            additionTotal = additionTotal + factorialAnswer;
        }
        factorialAnswer = additionTotal;
    }
    console.log(factorialAnswer);
    
}
calculateFactorialWithoutMultiply(5);








/*
========================================================================
Q37.  
Function banao jo 1 se n tak sabhi prime numbers print kare.  
Example:  
printPrimes(50)  
========================================================================
*/
function listPrimeValues(endingPoint) {
    let matchedFactors = 0;
    for(let testedValue = 1;testedValue <= endingPoint;testedValue++){
        matchedFactors = 0;
        for(let checkDivisor = 1; checkDivisor <= testedValue;checkDivisor++){
            if(testedValue % checkDivisor === 0){
                matchedFactors = matchedFactors + 1;
            }
        }
        if(matchedFactors === 2){
            console.log(testedValue);
        }
    }
}
listPrimeValues(10);








/*
=============================================================================
Q38.  
Function banao jo kisi number ka reverse nikale aur bataye kitne 
digits even hain.  
Example:  
24831  
Output:  
Reverse: 13842  
Even Digits: 3 
=============================================================================
*/
function reverseAndCountEvens(sourceValue){
    let workingValue = sourceValue;
    let digitPiece = 0;
    let reversedValue = 0;
    let evenDigitCount = 0;
    while(workingValue > 0){
        digitPiece = workingValue % 10;
        reversedValue = reversedValue * 10 + digitPiece;
        if(digitPiece % 2 === 0){
            evenDigitCount = evenDigitCount + 1;
        }
        workingValue = Math.floor(workingValue / 10);
    }
    console.log(`Reverse: ${reversedValue}`);
    console.log(`Even Digits: ${evenDigitCount}`);
    
}
reverseAndCountEvens(24831);








/*
=================================================================================
Q39.  
Function banao jo 1 se n tak sabhi numbers ka factorial print kare.  
Example: factorialSeries(5) 
Output:  
1! = 1  
2! = 2  
3! = 6  
4! = 24  
5! = 120 
=================================================================================
*/
function showFactorialSeries(seriesLimit){
    let seriesResult = 1;
    for(let seriesNumber = 1; seriesNumber <= seriesLimit;seriesNumber++){
        seriesResult = 1;
        for(let multiplierValue = 1;multiplierValue <= seriesNumber;multiplierValue++){
            seriesResult = seriesResult * multiplierValue;
        }
        console.log(`${seriesNumber} = ${seriesResult}`);
        
    }
}
showFactorialSeries(5);








/*
========================================================================
Q40.  
Function banao jo kisi number ke factors ka sum return kare.  
Example:  
factorSum(12) Output:  
28  
========================================================================
*/
function computeDivisorSum(subjectValue){
    let divisorTotal = 0;
    for(let divisorCandidate = 1;divisorCandidate <= subjectValue;divisorCandidate++){
        if(subjectValue % divisorCandidate === 0){
            divisorTotal = divisorTotal + divisorCandidate;
        }
    }
    return divisorTotal;
}
console.log(computeDivisorSum(4));








/*
================================================================================
Q41.  
Function banao jo check kare ki number Perfect Number hai ya 
nahi.  
Example:  
6  
Kyuki:  
1 + 2 + 3 = 6 
================================================================================
*/
function identifyPerfectValue(perfectCandidate){
    let properDivisorSum = 0;
    for(let properDivisor = 1;properDivisor < perfectCandidate;properDivisor++){
        if(perfectCandidate % properDivisor === 0){
            properDivisorSum = properDivisorSum + properDivisor;
        }
    }
    if(properDivisorSum === perfectCandidate){
        console.log("Perfect Number");
    }else{
        console.log("Not a Perfect Number");
        
    }
}
identifyPerfectValue(28);








/*
====================================================================
Q42.  
Function banao jo 1 se n tak sabhi Perfect Numbers print kare.  
====================================================================
*/
function displayPerfectSeries(maximumRange){
    let divisorSumValue = 0;
    for(let scanValue = 1;scanValue <= maximumRange;scanValue++){
        divisorSumValue = 0;
       for(let divisorTrial = 1;divisorTrial < scanValue;divisorTrial++){
        if(scanValue % divisorTrial === 0){
            divisorSumValue = divisorSumValue + divisorTrial;
        }
       }
       if(divisorSumValue === scanValue){
        console.log(scanValue);
        
       }
       
    }
   
}
displayPerfectSeries(50);








/*
=============================================================================
Q43.  
Function banao jo kisi number ke digits ko ascending order me print 
kare.  
Example:  
53142  
Output:  
12345  
==============================================================================
*/
function printAscendingDigits(digitSource){
    let workingDigits = digitSource.toString();
    let extractedDigit = workingDigits.split("");
    let orderDigit = extractedDigit.sort();
    let ascendingResult = orderDigit.join();
    return ascendingResult;
}
console.log(printAscendingDigits(654321));








/*
===========================================================================
Q44.  
Function banao jo kisi number ke digits ko descending order me 
print kare.  
Example:  
53142  
Output:  
54321  
===========================================================================
*/
function printDescendingDigits(sourceDigits){
    let pendingDigits = sourceDigits.toString();
    let currentDigit = pendingDigits.split("");
    let rankDigit = currentDigit.sort((a,b)=> b - a);
    let descendingValue = rankDigit.join();
    return descendingValue;
}
console.log(printDescendingDigits(84465645));








/*
=====================================================================
Q45.  
Function banao jo check kare number Armstrong hai ya nahi aur 
saath me digits ka cube-sum bhi print kare. 
=====================================================================
*/
function verifyArmstrongCubeTotal(armstrongInput){
    let numString = armstrongInput.toString();
    let digitsArray = numString.split("");
    let cubeSum = 0;
    for(let i = 0; i < digitsArray.length;i++){
        let digit = digitsArray[i];
        digit = Number(digit);
        let cube = digit * digit * digit;
        cubeSum = cubeSum + cube;
    }
    if(armstrongInput === cubeSum){
        console.log("Armstrong",cubeSum);
    }else{
        console.log("Not Armstrong",cubeSum);
        
    }
}
verifyArmstrongCubeTotal(135);








/*
================================================================================
Q46.  
Function banao jo 1 se n tak:  
• Fizz   
• Buzz   
• Pop  print kare aur saath me count bhi rakhe ki Fizz kitni 
baar aaya, Buzz kitni baar aaya, Pop kitni baar aaya. 
================================================================================
*/
function countFizzBuzzPopOutputs(loopEnd){
    let fizzOccurrences = 0;
    let buzzOccurrences = 0;
    let popOccurrences = 0;
    for(let activeNumber = 1; activeNumber <= loopEnd;activeNumber++){
        if((activeNumber % 3 === 0 && activeNumber % 5 === 0) && activeNumber % 7 === 0){
            console.log("FizzBuzzPop");
            fizzOccurrences = fizzOccurrences + 1;
            buzzOccurrences = buzzOccurrences + 1;
            popOccurrences = popOccurrences + 1;
        }else if(activeNumber % 3 === 0 && activeNumber % 5 === 0){
            console.log("FizzBuzz");
            fizzOccurrences = fizzOccurrences + 1;
            buzzOccurrences = buzzOccurrences + 1;
        }else if(activeNumber % 3 === 0 && activeNumber % 7 === 0){
            console.log("FizzPop");
            fizzOccurrences = fizzOccurrences + 1;
            popOccurrences = popOccurrences + 1;
        }else if(activeNumber % 5 === 0 && activeNumber % 7 === 0){
            console.log("BuzzPop");
            buzzOccurrences = buzzOccurrences + 1;
            popOccurrences = popOccurrences + 1;
        }else if(activeNumber % 3 === 0){
            console.log("Fizz");
            fizzOccurrences = fizzOccurrences + 1;
        }else if(activeNumber % 5 === 0){
            console.log("Buzz");
            buzzOccurrences = buzzOccurrences + 1;
        }else if(activeNumber % 7 === 0){
            console.log("Pop");
            popOccurrences = popOccurrences + 1;
        }else{
            console.log(activeNumber);   
        }
    }
    console.log(`fizzOccurrences :- ${fizzOccurrences}`);
    console.log(`buzzOccurrences :- ${buzzOccurrences}`);
    console.log(`popOccurrences :- ${popOccurrences}`);
    
}
countFizzBuzzPopOutputs(15);








/*
============================================================================
Q47.  
Function banao jo kisi number ka largest prime factor return 
kare. Example:  
84  
Output:  
7 
=============================================================================
*/
function findLargestPrimeDivisor(factorSource) {
  let largestPrimeValue = 0;

  for (
    let possibleFactor = 2;
    possibleFactor <= factorSource;
    possibleFactor++
  ) {
    if (factorSource % possibleFactor === 0) {
      let totalMatches = 0;

      for (
        let testDivider = 1;
        testDivider <= possibleFactor;
        testDivider++
      ) {
        if (possibleFactor % testDivider === 0) {
          totalMatches = totalMatches + 1;
        }
      }

      if (totalMatches === 2) {
        largestPrimeValue = possibleFactor;
      }
    }
  }

  return largestPrimeValue;
}
console.log(findLargestPrimeDivisor(84));








/*
===============================================================================
Q48.  
Function banao jo kisi range me sabse bada prime number return 
kare.  
Example:  
largestPrime(50, 100)  
===============================================================================
*/
function returnHighestPrimeInRange(lowerBound, upperBound) {
  let highestPrimeFound = 0;

  for (
    let rangeCandidate = lowerBound;
    rangeCandidate <= upperBound;
    rangeCandidate++
  ) {
    let divisorAmount = 0;

    for (
      let divisorInspector = 1;
      divisorInspector <= rangeCandidate;
      divisorInspector++
    ) {
      if (rangeCandidate % divisorInspector === 0) {
        divisorAmount = divisorAmount + 1;
      }
    }

    if (divisorAmount === 2) {
      highestPrimeFound = rangeCandidate;
    }
  }

  return highestPrimeFound;
}

console.log(returnHighestPrimeInRange(50, 100));









/*
==============================================================================
Q49.  
Function banao jo kisi number ke digits ka product aur sum dono 
return kare.  
Example:  
234  
Output:  
Sum = 9  
Product = 24 
==============================================================================
*/
function calculateDigitSumAndProduct(numberInput){
    let unprocessedNumber = numberInput.toString();
    let digitsArray = unprocessedNumber.split("");
    let digitsSum = 0;
    let digitsProduct = 1;
    for(let i = 0; i < digitsArray.length; i++){
        let digit = digitsArray[i];
        digit = Number(digit);
        digitsSum = digitsSum + digit;
        digitsProduct = digitsProduct * digit;
    }
    console.log("Sum =", digitsSum);
    console.log("Product =", digitsProduct);
}
calculateDigitSumAndProduct(234);








/*
=====================================================================
Q50.  
Function banao jo 1 se n tak aise numbers count kare:  
• 3 se divisible   
• 5 se divisible nahi   
• odd hone chahiye  
=====================================================================
*/
function findSpecialNumbers(countlimit){
    let total = 0;
    for(let i = 1;i <= countlimit;i++){
        if(i % 3 === 0 && i % 5 !== 0){
            if(i % 2 === 1){
                total++;
            }
        }
    }
    console.log(total);
}
findSpecialNumbers(20);








/*
===================================================================================
Q51.  
Function banao jo kisi number ka binary representation manually 
print kare.  
Example:  
10  
Output:  
1010 
===================================================================================
*/
function convertNumberToBinary(decimalInput){
    let remainingValue = decimalInput;
    let binaryResult = "";
    while(remainingValue > 0){
        let binaryDigit = remainingValue % 2;
        binaryResult = binaryDigit + binaryResult;
        remainingValue = Math.floor(remainingValue / 2);
    }
    console.log(binaryResult);
    
}
convertNumberToBinary(10);








/*
===========================================================================
Q52.  
Function banao jo decimal number ko binary me convert kare aur 
binary ke 1s count kare. 
===========================================================================
*/
function convertDecimalAndCountOnes(decimalValue){
    let conversionNumber = decimalValue;
    let binarySequence = "";
    let onesCounter = 0;
    while(conversionNumber > 0){
        let remainderDigit = conversionNumber % 2;
        binarySequence = remainderDigit + binarySequence;

        if(remainderDigit === 1){
            onesCounter = onesCounter + 1;
        }
        conversionNumber = Math.floor(conversionNumber / 2);
    }
    console.log(`Binary:- ${binarySequence}`);
    console.log(`Count of 1s:- ${onesCounter}`);   
}
convertDecimalAndCountOnes(10);








/*
=============================================================================
Q53.  
Function banao jo kisi number ke factors count kare aur bataye:  
• Prime   
• Composite   
• Neither   
==============================================================================
*/
function identifyNumberCategory(inputValue) {
    let totalFactors = 0;
    let checkValue = 1;
    let factorFound = 0;

    while (checkValue <= inputValue) {
        if (inputValue % checkValue === 0) {
            totalFactors++;
        }
        checkValue++;
    }
    if (inputValue === 1) {
        console.log("Neither");
    } else if (totalFactors === 2) {
        console.log("Prime");
    } else {
        console.log("Composite");
    }
}
identifyNumberCategory(7);








/*
==========================================================================
Q54.  
Function banao jo kisi range me sabhi Armstrong numbers print 
kare. 
==========================================================================
*/
function printArmstrongNumbersInRange(rangeStart, rangeEnd) {
    for (let currentNumber = rangeStart; currentNumber <= rangeEnd; currentNumber++) {
        
        let digitHolder = currentNumber.toString().split("");
        let digitPowerSum = 0;

        for (let i = 0; i < digitHolder.length; i++) {
            let extractedDigit = digitHolder[i];
            extractedDigit = Number(extractedDigit);
            let cube = extractedDigit * extractedDigit * extractedDigit;
            digitPowerSum = digitPowerSum + cube;
        }

        if (digitPowerSum === currentNumber) {
            console.log(currentNumber);
        }
    }
}
printArmstrongNumbersInRange(1, 500);








/*
=============================================================================
Q55.  
Function banao jo kisi number ke har digit ka factorial nikale aur 
unka sum print kare.  
Example:  
145  
=============================================================================
*/
function calculateDigitFactorialSum(factorialInput){
    let remainingDigits = factorialInput.toString().split("");
    let factorialSum = 0;
    for(let i = 0;i <= remainingDigits.length - 1;i++){
        let selectedDigit = remainingDigits[i];
        selectedDigit = Number(selectedDigit);
        let digitFactorial = 1;
        for(let j = 1; j <= selectedDigit;j++){
            digitFactorial = digitFactorial * j;
        }
        factorialSum = digitFactorial + factorialSum;

    }
    console.log(factorialSum);
    
}
calculateDigitFactorialSum(145);








/*
========================================================================
Q56
Function banao jo kisi number ke sabhi prime factors print kare.  
Example:  
primeFactors(84) Output:  
2 2 3 7  
========================================================================
*/
function displayPrimeFactors(factorNumber){
    let remainingFactor = factorNumber;
    let factorCandidate = 2;
    while(remainingFactor > 1){
        if(remainingFactor % factorCandidate === 0){
            let primeFactor = factorCandidate;
            console.log(primeFactor);
            remainingFactor = remainingFactor / factorCandidate;
        }else{
            factorCandidate++;
        }
    }
}
displayPrimeFactors(84);








/*
===============================================================================
Q57.  
Function banao jo 1 se n tak sabhi numbers me total kitne prime 
numbers hain aur unka sum bhi print kare. 
===============================================================================
*/
function analyzePrimeCountAndSum(upperLimit) {
    let primeCount = 0;
    let primeSum = 0;
    for (let numberCheck = 2; numberCheck <= upperLimit; numberCheck++) {
        let factorCounter = 0;
        for (let i = 2; i < numberCheck; i++) {
            if (numberCheck % i === 0) {
                factorCounter++;
            }
        }
        if(factorCounter === 0){
            primeCount++;
            primeSum = primeSum + numberCheck;
        }
    }
    console.log(`Prime Count: ${primeCount}`);
    console.log(`Prime Sum: ${primeSum}`);
}
analyzePrimeCountAndSum(10);








/*
=======================================================================================
Q58.  
Function banao jo kisi number ke digits ko reverse kare bina naya 
number variable banaye.
=======================================================================================
*/
function reverseDigitsWithoutExtraNumber(originalValue){
    originalValue = Number(originalValue.toString().split("").reverse().join(""));
    console.log(originalValue);
}
reverseDigitsWithoutExtraNumber(4321);








/*
=====================================================================================
Q59.  
Function banao jo check kare ki number Strong Number hai ya 
nahi. Example:  
145  
Kyuki:  
1! + 4! + 5! = 145  
=====================================================================================
*/
function checkStrongNumber(strongInput) {
    let digitValue;
    let digitFactorial;
    let factorialTotal = 0;
    let remainingNumber = strongInput;

    while (remainingNumber > 0) {
        digitValue = remainingNumber % 10;

        digitFactorial = 1;

        for (let i = 1; i <= digitValue; i++) {
            digitFactorial = digitFactorial * i;
        }

        factorialTotal = factorialTotal + digitFactorial;
        remainingNumber = Math.floor(remainingNumber / 10);
    }

    if (factorialTotal === strongInput) {
        console.log("Strong Number");
    } else {
        console.log("Not a Strong Number");
    }
}

checkStrongNumber(145);









/*
===============================================================================
Q60.  
Function banao jo 1 se n tak sabhi Strong Numbers print kare. 
===============================================================================
*/
function factorial(n) {
  let fact = 1;
  for (let i = 2; i <= n; i++) {
    fact *= i;
  }
  return fact;
}

function isStrong(num) {
  let sum = 0;
  let temp = num;

  while (temp > 0) {
    let digit = temp % 10;
    sum += factorial(digit);
    temp = Math.floor(temp / 10);
  }

  return sum === num;
}

function printStrongNumbers(n) {
  for (let i = 1; i <= n; i++) {
    if (isStrong(i)) {
      console.log(i);
    }
  }
}

printStrongNumbers(1000);








/*
==========================================================================
61. Write a function greet(name) that returns "Hello, <name>!".
==========================================================================
*/
function greet(name){
    return `Hello, ${name}!` ;
}
console.log(greet("Mohd Asif"));








/*
======================================================================================================================
62. Write an add(a, b) function as a function declaration and again as a function expression. Call 
both. 
======================================================================================================================
*/

//Function Declaration
function add(a,b){
    return a + b;
}

//Function Expression
let sum = function(a,b){
    return a + b;
}

console.log(add(10,20));
console.log(sum(10,20));








/*
======================================================================================
63. Write a function that takes two numbers and returns the larger one.
======================================================================================
*/
function largest(a,b){
    if(a >= b){
        return a;
    }else{
        return b;
    }
}
console.log(largest(5,5));








/*
===============================================================================
64. Write a function checkEvenOdd(n) that returns "even" or "odd". 
===============================================================================
*/
function checkEvenodd(n){
    if(n % 2 === 0){
        return "Even";
    }else{
        return "Odd";
    }
}
console.log(checkEvenodd(7));










/*
===================================================================================================
65. Write power(base, exp = 2) using a default parameter. Call it with one and with two 
arguments.
===================================================================================================
*/
function power(base, exp = 2){
    return base ** exp;
}
console.log(power(5));
console.log(power(5, 3));








/*
======================================================================================================
66. Write a function that returns both the minimum and maximum of an array (return an object). 
======================================================================================================
*/
function getMinMax(arr) {
      return {
          min: Math.min(...arr),
          max: Math.max(...arr)
      };
    }
console.log(getMinMax([10,2,6,9,8]));









/*
================================================================
67. Write a function that counts the vowels in a string. 
================================================================
*/
function vowelCount(str) {
    let count = 0;
    let lowerCase = str.toLowerCase();
    console.log(lowerCase);
    for (let i = 0; i < lowerCase.length; i++) {
        let char = lowerCase[i];
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count = count + 1;
        }
    }
    return count;
}
console.log(vowelCount("Hello"));








/*
============================================================================
68. Write a function that returns the factorial of n using a loop. 
============================================================================
*/
function factorial(facVal){
    let total = 1;
    for(let i = 1; i <= facVal;i++){
        total = total * i;
    }
    return total;
}
console.log(factorial(5));









/*
==========================================================================================
69. Write the factorial function again using recursion. What is the base case? 
==========================================================================================
*/
function factorial(n) {
    // Base Case
    if (n === 0 || n === 1) {
        return 1;
    }

    // Recursive Case
    return n * factorial(n - 1);
}

console.log(factorial(5));








/*
=======================================================================================================
70. Write a function run(callback) that calls the callback with the value 10. Pass different 
callbacks to it. 
=======================================================================================================
*/
function run(callback) {
    callback(10);
}

function square(num) {
    console.log(num * num);
}

function double(num) {
    console.log(num * 2);
}

function print(num) {
    console.log(num);
}

run(square);
run(double);
run(print);








/*
============================================================================================
71. Write multiplier(n) that returns a function which multiplies its input by n. 
============================================================================================
*/
function multiplier(n){
    return function multiplies(input){
        return n * input;
    }
}
let result = multiplier(2);
console.log(result(5));







/*
=======================================================================================
72. Write an IIFE (Immediately Invoked Function Expression) that logs "Hello". 
=======================================================================================
*/
(function(){
    console.log("Hello");
})();








/*
=======================================================================================================
73. What is the difference between parameters and arguments? Write a function and call it with 
extra arguments to show it. 
=======================================================================================================
*/
function acceptParameter(a,b){
    console.log(a,b);
}
acceptParameter(2,3,4,5);








/*
=======================================================================================
74. Write sum() that adds any number of arguments using the arguments object. 
=======================================================================================
*/
function sum(){
    let total = 0;
    for(let i = 0; i < arguments.length;i++){
        total = arguments[i] + total;
    }
    return total;
}
console.log(sum(1,2,3,4));








/*
============================================================
75. Write one pure function and one impure function.
============================================================
*/
let a = 12;

// pure Function 
function pure(){
    console.log("Hello World");
}
pure();

//impure Functions
function impure(){
    a++;
    console.log(a);
}
impure();








/*
=====================================================================
76. Write a function that checks whether a number is prime. 
=====================================================================
*/
function isPrime(num) {
    if (num <= 1) {
        return false;
    }

    // Check from 2 to the square root of num
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

// Test cases
console.log(isPrime(2));  // true
console.log(isPrime(7));  // true
console.log(isPrime(10)); // false
console.log(isPrime(1));  // false
console.log(isPrime(13)); // true








/*
========================================================
77. Write a function that reverses a string. 
========================================================
*/
function reverseString(str) {
    return str.split("").reverse().join("");
}

// Test case
console.log(reverseString("hello"));








/*
==========================================================================================
78. Write calculator(a, b, op) using switch for + - * /. Handle division by zero. 
==========================================================================================
*/
function calculate(a,b,op){
    let result;
    switch(op){
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            if(b === 0){
                return "Error: Divison by zero is not allowed";
            }
            result = a / b;
            break;
        default:
            return "Invalid operator! please use +, -, *, /,";
    }
    return result;
}
console.log(`Addition:- ${calculate(5,3,'+')}`);
console.log(`Subtraction:- ${calculate(5,3,'-')}`);
console.log(`Multiplication:- ${calculate(5,3,'*')}`);
console.log(`Division:- ${calculate(10,2,'/')}`);