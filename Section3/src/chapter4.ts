// 대수타입
// --> 여러개의 타입을 합성해서 새롭게 만들어낸 타입
// 합집합 타입과, 교집합 타입이 존재합니다.


// 1. 합집합 - union 타입
// | 를 이용하여 여러개의 union type을 만들 수 있다
let a: string | number | boolean;
a = 1;
a = 'hello';

a = true;


let arr: (number | string | boolean)[] = [1, 'hello', true];


type Dog = {
    name: string;
    color: string;
}

type Person = {
    name: string;
    language: string;
}

// Dog | Person 타입의 합집합
type Union1 = Dog | Person;

let union1: Union1 = {
    // Dog 타입
    name: "",
    color: "",
}
let union2: Union1 = {
    // Person 타입
    name: "",
    language: "",
}
let union3: Union1 = {
    // Dog와 Person 교집합 객체
    name: "",
    color: "",
    language: ""
}
// let union4:Union1 ={
//     // 합집합 타입에 포함되지 않음
//     name:""
// };

// 2. 교집합 타입 - intersection 타입
let variable: number & string; // number & string 타입은 교집합이 없으므로 never 타입이 됨

type Intersection = Dog & Person;
let intersection1: Intersection = {
    name: "",
    color: "",
    language: ""
}