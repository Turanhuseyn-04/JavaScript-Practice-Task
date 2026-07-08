"use strict"
//Task 1 regular
// function reverseStr(text){
//     return text.split("").reverse().join("");
// }
// console.log(reverseStr("Hello"));

//Task 1 arrow
// let reverseStr = (text) => {
//     return text.split("").reverse().join("");
// }
// console.log(reverseStr("Rockstar"));

//Task 2 regular
// function findDateOfBirth(age, year){
//     return year - age;
// }
// console.log("You are born in:" + " " + findDateOfBirth(17, 2026));

//Task 2 arrow
// const findDateOfBirth = (age, year) => {
//     return year - age;
// }
// console.log("You are born in:" + " " + findDateOfBirth(27, 2026));

//TASK 3
let person1 = {
    id: 1,
    name: "Turan",
    fullname: "Turan Huseynov",
    age: 17,
    salary: 2500
}
let person2 = {
    id: 2,
    name: "Huseyn",
    fullname: "Huseyn Abilov",
    age: 23,
    salary: 2750
}
let person3 = {
    id: 3,
    name: "Tural",
    fullname: "Tural Hesenov",
    age: 27,
    salary: 2600
}
let person4 = {
    id: 4,
    name: "Elmir",
    fullname: "Elmir Ramazanli",
    age: 33,
    salary: 3150
}
let persons = [person1, person2, person3, person4];
// Task 3.1 regular
// function showCountOfPersons(persons){
//     return persons.length;
// }
// console.log("Count of persons:" + " " + showCountOfPersons(persons));

// Task 3.1 arrow
// let showCountOfPersons = (persons) => {
//     return persons.length;
// }
// console.log("Count of persons:" + " " + showCountOfPersons(persons));

// Task 3.2 regular
// let count = 0;
// let sumofsalary = 0;
// function getavarageOfSalary(persons){
//     for (let i = 0; i < persons.length; i++) {
//         sumofsalary += persons[i].salary;
//         count++;
//     }
//     let avarage = sumofsalary / count;
//     return avarage;
// }
// console.log("Avarage of salary:" + " " + getavarageOfSalary(persons));

// Task 3.2 arrow
// let getavarageOfSalary = (persons) => {
//     let count = 0;
//     let sumofsalary = 0;
//     for (let i = 0; i < persons.length; i++) {
//         sumofsalary += persons[i].salary;
//         count++;
//     }
//     let avarage = sumofsalary / count;
//     return avarage;
// }
// console.log("Avarage of salary:" + " " + getavarageOfSalary(persons));

// Task 3.3 regular
// function searchByFullName(persons, fullname){
//     for (let i = 0; i < persons.length; i++) {
//         if(persons[i].fullname.trim().toLowerCase().includes(fullname.trim().toLowerCase())){
//             let personinfos = `Fullname: ${persons[i].fullname}, Age: ${persons[i].age}, Salary: ${persons[i].salary}`;
//             return personinfos;
//         }
//     }
//     return "Person not found";
// }
// console.log(searchByFullName(persons, "abil"));

// Task 3.3 arrow
let searchByFullName = (persons, fullname) => {
    for (let i = 0; i < persons.length; i++) {
        if(persons[i].fullname.trim().toLowerCase().includes(fullname.trim().toLowerCase())){
            let personinfos = `Fullname: ${persons[i].fullname}, Age: ${persons[i].age}, Salary: ${persons[i].salary}`;
            return personinfos;
        }
    }
    return "Person not found";
}
console.log(searchByFullName(persons, "huseyN"));
