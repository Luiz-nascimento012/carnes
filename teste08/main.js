let num = [4, 2, 5]
num[3] = 19
num.sort((a,b) => a - b)

for(let c in num) {
    console.log(num[c])
}