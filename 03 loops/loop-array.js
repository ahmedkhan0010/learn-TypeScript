var reviews = [5, 4.5, 4, 5, 3.5];
var total = 0;
for (var i = 0; i < reviews.length; i++) {
    console.log("Review #".concat(i + 1, ": ").concat(reviews[i]));
    total += reviews[i];
}
var average = total / reviews.length;
console.log("Average Review: ".concat(average));
