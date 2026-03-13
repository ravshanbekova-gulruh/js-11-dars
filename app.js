//Array mathods

const arr = [1, 2, 3, 4, 5]; 

// 1.push - arrrayga yangi elemant qo'shadi (oxiriga)
arr.push(6);
console.log(arr);

// 2.pop - arrayni oxirgi elementini o'chiradi
arr.pop();
console.log(arr);

// 3. unshift - arrayga yangi element qo'shadi (boshiga)
arr.unshift(0);
console.log(arr);

// 4. shift -   arraydan element o'chiradi (boshidan) 
arr.shift();
console.log(arr);

// 5. concat - ikki arrayni  birlashtirib, yangi array hosil; qiladi 
const arr2 = [ 7, 8, 9, 10];
const newArr = arr.concat(arr2);
console.log(newArr);

// 6. slice - nusxalash, qirqish
const sliceArr = arr.slice(2, 5);
console.log(sliceArr);

// 7. splice - arrayning ma'lum elementlarning array bo'yicha o'zgartirish
arr.splice (1, 3, 9,10)
console.log(arr, 'test');

// 8.delete - index bo'yicha o'chirish
delete arr[1];
console.log(arr);

// 9. join - qo'shish
const str = ['a', 'b', 'c'];
console.log(str.join('')); 

// 10. reverse - arrayni teskari o'girish 
 console.log(arr.reverse());    
 console.log(arr.join(''));
