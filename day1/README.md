# Day One
## Part one
The first day's challenge gives us a list of IDs represented by numbers, the goal is to count those IDs and find the 3 most common ones. My first instinct is to use a hash map (or dictionary or w/e), this way, each number only has one instance and I can increment the amount per ID easily.
Ok, so now I gotta somehow sort this map and get the first 3 numbers.
Ok, I "figured" (found a way on geeksforgeeks) it out, you can get the keys into an array, sort that array by the amount of each number and boom, you're gucci.

## Part two
Part two is simple, instead of the 3 most used, we used the 3 least. We already have a sorted array, so it's just editing the code.
I also wanted to make it a bit more clean by changing how we get the values by making a for loop.


Run with
```
go build main.go
./main(.exe)
```