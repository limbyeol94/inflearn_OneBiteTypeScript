// 타입추론 :  자동으로 타입을 추론함

// 변수의 초기값 추론
let a = 10;
let b = "hello";

let c = {
    id: 1,
    name: "임별",
    profile: {
        nickname: "winterlood",
    },
    urls: ["https://winterlood.col"]
};

let { id, name, profile } = c;

let [one, two, three] = [1, "hello", true];


function func(message = "hello") {
    return "hello";
}

// 암묵적인 any 타입 진화
let d; //any type
d = 10; // -> number type
d.toFixed();
// d.toUpperCase();

d = "hello"; // -> string type
d.toUpperCase();
// d.toFixed();


const num = 10;
const str = "hello";



let arr = [1, "string"]