// **************CHAPTER NO: 1 ****************
// Qno: 1 Write a script to greet your websibe visitor using  JS alert box. 

// Ans: 1 alert("Welcome to our websibe");

// Qno: 2 Write a script to display following message on your web page: 

// Ans: 2 alert("JavaScript Alert\n\nError! Please enter a valid password.");

// Qno: 3 Write a script to display following message on your web page: (Hint: Use line break)

//  Ans: 3 alert("javascript Alert \n\n Welcome to JS land...\n Happy Coding!");

// Qno: 4 Write a script to display following message in sequence:

//  Ans: 4 alert("javascript Alert \n\n Welcome to JS land...");
// alert("javascript Alert \n\n Happy Coding!");

// Qno: 5 Generate the following message through browser's developer console:

//  Ans: 5 alert("javascript Alert \n\n Hello.... I can run JS through my web browser's console");

// Qno: 6 Make use of alert in your new /existing HTML & CSS project.

// Ans: 6 alert("Welcome to new websibe ❤");

// Qno: 7 Practice placement of <script></script> element in following section of your project in exercise:6
// a. Head 
// b. Body (before your web page's HTML)
// c. Body (inside your web page's HTML)
// d. Body (After your web page's HTML )      
    
// Ans: 7  a. Head , <script>
// alert("Welcome to my website!");
// </script>
// b. <body>
// <script>
// alert("Welcome to my website!");
// </script>
// </body>
// c. <body>
// <h1>My Website</h1>
// <script>
// alert("Welcome to my website!");
// </script>
// </body>
// d. <body>
// <h1>My Website</h1>
// <p>Welcome to my page.</p>
// <script>
// alert("Welcome to my website!");
// </script>
// </body>

// *******************CHAPTER NO: 2 ************************
// Qno: 1 Declare a variable called Username

// Ans: 1 var userName;

// Qno: 2 Declare a variable called myName & assign to it string that represents your Full Name

// Ans: 2 let myName = "Zohamalik m. khalil";

// Qno: 3 Write script to 
// a. Declare a JS variable ,titled message. 
// b. Assign  "Hello world" to variable message.
// c. Display the message in alert box .

// Ans: 3 let message = "Hello World";
// alert("message")

// Qno:4 Write a script to save student's bio data in JS variables and show the data in alert boxes. 

// Ans: 4 let name = "zohamalik";
//        let age = "17 year old";
//        let certificate = "chacacter certificate";
//        alert(name);
//        alert(age);
//        alert(certificate);

// Qno: 5 Write a script to display the following alert using one JS variable:

// Ans: 5 let name1 = "APPLE";
// alert("name1");
// alert(name1.food(0, name1.length-1));
// alert(name1.food(0, name1.length-2));
// alert(name1.food(0, name1.length-3));
// alert(name1.food(0, name1.length-4));

// Qno: 6 Declare a variable called email assign to it a string that represents your Email Address (e.g.example@example .com).
// show the below mentional message in an  alert box.(Hint: use string concetenation)

// Ans: 5 let email = "zohaamalik2010@gmail.com";
// alert("email address is"+email);

// Qno: 7 Declare a variable called book & give it the value "A smarter way to learn JavaScript".
// Display the following message in an alert box:

// Ans: 7 let book = "A smarter way to learn JavaScript";
// alert("I am laern from the book"+ book);

// Qno: 8 Write a script to display this in browser through JS

// Ans: 8  document.write("Yah! I can write HTML content through JavaScript.");

// Qno: 9 Store following string in a variable and show in alert and browserr through JS 

// Ans: 9 let symbol = ("▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬");
// alert(symbol);
// ********************CHAPTER NO: 3*****************************

//                                  Qno: 1 
// Ans: 1 let age = 18;
// alert("I am age"+ age);                              

//                                Qno: 2
// Ans:2 var visitCount = localStorage.getItem("visits");

// if (visitCount === null) {
//     visitCount = 0;
// }

// visitCount++;

// localStorage.setItem("visits", visitCount);

// document.write("You have visited this site " + visitCount + " times.");

//                            Qno: 3
// Ans: 3 let birthday = 2010;
//     document.write("My birth year is " + birthday );
//     document.write("<br>");
//     document.write("Data type of my declared variable is number");

//                                  Qno:4 
// Ans: 4 let clientname = ("zohamalik");
// let order = 10;
// let producttitle = ("T- shirt");
// document.Write("<br>"+ clientname + "</br>" , "<br>" + order + "</br>" , "<br>"+producttitle + "</br>"+" on XYZ clothing Store");

// *******************CHAPTER NO: 4******************************

//                           Qno: 1 
// Ans: 1   1) var name, age, city;
// 2)myName
// user_age
// $price
// _value 
// my1stvariable   
// &&&&&&&&&&&&&& 1name&&&&&&&&&&
// user-name 
// my name 
// var 
// @Price  
// 3)  <!DOCTYPE html>
// <html>
// <head>
//     <title>JavaScript Variables</title>
// </head>
// <body>

// <h2>Rules for naming JS variables</h2>

// <p>
// Variable names can only contain letters, numbers,
// dollar signs and underscores.
// </p>

// <p>
// Variables must begin with a letter, dollar sign
// or underscore.
// </p>

// <p>Variable names are case sensitive.</p>

// <p>Variable names should not be JS keywords.</p>

// <script>
// var name, age, city;
// </script>

// </body>
// </html>
// a) Rules for naming JS variables
// b) Variable names can only contain letters, numbers, dollar signs and underscores.
// c) Variables must begin with a letter, dollar sign or underscore.
// d) Variable names are case sensitive.
// e) Variable names should not be JS keywords.

// ********************CHAPTER NO:5**************************

//                       Qno: 1
// Ans:1  var num1 = prompt("Enter Your First Number");
// var num2 = prompt("Enter Your Second Number");
// var sum = num1+ num2;
// document.write("Sum of " + num1 + " and " + num2 + " is: " + sum) ;

//                      Qno: 2
//                      For Subtraction: 
// Ans: 2   var num1 = prompt("Enter Your First Number");
// var num2 = prompt("Enter Your Second Number");
// var Subtraction = num1+ num2;
// document.write("Subtraction of " + num1 + " and " + num2 + " is: " + sum);

//                     For  Multiplication:
// var num1 = prompt("Enter Your First Number");
// var num2 = prompt("Enter Your Second Number");
// var Multiplication = num1*num2;
// document.write("Multiplication of " + num1 + " and " + num2 + " is: " + sum);

//                    For Division:
// var num1 = prompt("Enter Your First Number");
// var num2 = prompt("Enter Your Second Number");
// var Division = num1/num2;
// document.write("Division of " + num1 + " and " + num2 + " is: " + sum);        

//                    For  Modulus:
//  var num1 = prompt("Enter Your First Number");
// var num2 = prompt("Enter Your Second Number");
// var  Modulus = num1%num2;
// document.write(" Modulus of " + num1 + " and " + num2 + " is: " + sum);    

//                            Qno: 3 
// Ans: 3  a. Declare a variable.
// var Variable;

//  b. Show the value of the variable in your browser.
// document.write("Value after variable declaration is: " + Variable + "<br>");

//  c. Initialize the variable with some number.
// Variable = 5;

//  d. Show the value of the variable in your browser.
// document.write("Initial value: " + Variable + "<br>");

//  e. Increment the variable.
// Variable++;

//  f. Show the value of the variable in your browser.
// document.write("Value after increment is: " + Variable + "<br>");

//  g. Add 7 to the variable.
// Variable += 7;

// h. Show the value of the variable in your browser.
// document.write("Value after addition is: " + Variable + "<br>");

// i. Decrement the variable.
// Variable--;

// j. Show the value of the variable in your browser.
// document.write("Value after decrement is: " + Variable + "<br>");

// k. Show the remainder after dividing the variable's value by 3.
// var remainder = Variable % 3;

// l. Show the remainder in your browser.
// document.write("The remainder is: " + remainder + "<br>");                  

//                         Qno: 4 
// Ans: 4 var price = 600;
// var ticket = 5;
// var totalcost = price * ticket;
// console.log("The cost of buying" + ticket + "ticket is" + totalcost +"PKR.");

//                       Qno: 5 
// Ans: 5 var  num = + prompt("Enter Your Number:") ;
// document.write("Table of" + num + "<br>");
// for (var i = 1 ;i<= 10; i++){
//     var table = num * i;
//     document.write(num + "x" +i+ "=" + table + "<br>");
// }

//                                 Qno: 6
// Ans:6 var celsiusTemperature  = 25;
// var fahrenheitTemperature = (celsiusTemperature * 9/5)+ 32;
// document.write(celsiusTemperature + "°C is " + fahrenheitTemperature "°F <br>");

// var fahrenheitTemperature2 = 70;
// var celsiusTemperature2 = (fahrenheitTemperature - 32)*5/9;
// document.write(fahrenheitTemperature2 + "°F is" + celsiusTemperature2 + "°C" );

//                            Qno: 7
// Ans:7 var item1price = 650;
// var item2price = 100;
// var item1Quantity = 3;
// var item2Quantity  = 7;
// var shippingCharges = 100;

// var totalcost = (item1price * item1Quantity) + (item2price * item2Quantity) +  shippingCharges;
// document.write("<h1>Shopping Cart</h1>");
// document.write("<br> price of item 1 is" + item1price + "<br>");
// document.write("<br> Quantity of item is" + item1Quantity + "<br>");

// document.write("<br> price of item 2 is" + item2price + "<br>");
// document.write("<br> Quantity of item  2 is" + item2Quantity + "<br>");

// document.write("shippingCharges:" + shippingCharges + "<br><br>");
// document.write("Tatal cost of order is" + totalcost);


//                        Qno: 8
// Ans: 8 var totalmark = 980;
// var markObtained = 804;
// var percentage = (markObtained / totalmark) * 100;

// percentage = (percentage * 100) / 100;
// document.write("<h1>Marks Sheet</h1>");
// document.write("Totalmark:" + totalmark + "<br>");
// document.write("MarkObtained:" + markObtained + "<br>");
// document.write("Percentage :" + percentage + "%");

//                          Qno: 9 
// Ans: 9 var dollar = 10;
// var riyals = 25;
// var totalrupes = (dollar* 104.80) + (riyals* 28);

// document.write("Total Currency in PKR:" + totalrupes);


//                        Qno: 10
// Ans: 10 var num = 7;
// var result ((num + 5) * 10)/2;
// document.write("Result:" + result);

//                           Qno: 11
// Ans: 11 var currentyear = 2026;
// var birthyear = 2010;
// var age1 = currentyear-birthyear;

// document.write("<h1> age Calculator </h1>");
// document.write("CurrentYear :" + currentyear + "<br>");
// document.write("BirthYear :" + birthyear + "<br>");
// document.write("Your age is :" + age1 + "year old.");

//                             Qno: 12
// Ans: 12 var radius = 20;
// var circumference = 2*3.142* radius;
// var area = 3.142* (radius* radius);

// document.write("<h1> The Geometrizer </h1>");
// document.write("Radius ot the circle :" + radius + "<br>");
// document.write("The circumference is" + circumference + "<br>");
// document.write("The area is " + area "<br>");


//                                       Qno: 13 
// Ans: 13   var fav snack = "chocolate chip";
// var currentage = 17 ;
// var maximumage = 65;
// var Ammountperday = 3;


// var yearsRemaining = maximumAge - currentAge;
// var  totalQuantity = amountPerDay * yearsRemaining *365;

// document.write("<h1> The Life Time Supply Calculator </h1>");
// document.write("fav snack:"+ fav snack +" <br>");
// document.write("currentage :" + currentage + "<br>");
// document.write("Estimated maximumage" + maximumage + "<br>");
// document.write("Ammount of snack per day" +  Ammountperday + "<br>");
// document.write("you will end" + totalQuantity + "" + fav snack + " to last you until the ripe old age of " + maximumage + "." );
