function strings()
{
    var string1 = document.getElementById("initString").value;
    var string2 = document.getElementById("2ndString").value;

    var string3 = string1.substr(1,7);

   // document.getElementById("resultString").innerHTML = "substring of string1 for (1,4) = " + string3;

   // i = case insensitive 

   var repStr1 = string1.replace(/asd/i, "qwe");
   //document.getElementById("resultString").innerHTML = "replace asd with qwe case insensitive " + repStr1;

   var repStr2 = string1.replace(/asd/g, "qwe");
 //  document.getElementById("resultString").innerHTML = "replace multiples asd with qwe " + repStr2;
   // g = repeat for all occurances
   //  can't use both so do this:

   var repStr3 = string1.toLowerCase();
    repStr3 = repStr3.replace(/asd/g, "qwe");
  // document.getElementById("resultString").innerHTML = " converted to LC then replace multiples asd with qwe " + repStr3;

var repStr4 = string1.toUpperCase();
//document.getElementById("resultString").innerHTML = "string `1 in upper case " + repStr4;

var revStr = string1.split("");
document.getElementById("resultString").innerHTML = "string 1 split = " + revStr;

revStr = revStr.reverse();
document.getElementById("resultString").innerHTML = "str1 split and reversed = " + revStr;

revStr = revStr.join("");
document.getElementById("resultString").innerHTML = "str1 split, reversed, and joined = "+ revStr;

if (revStr != string1)
{
    document.getElementById("resultString").innerHTML = "NOT equal";
}
else
{
    document.getElementById("resultString").innerHTML = "EQUAL";
}

var newRev = "";
var i;

for (i = string1.length - 1; i>=0; i--)
{
    newRev += string1[i];
}
document.getElementById("resultString").innerHTML = "Reverse using for loop " + newRev;








}