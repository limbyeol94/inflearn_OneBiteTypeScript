// 함수타입의 호환성
// 특정 함수타입을 다른 함수타입으로 취급해도 괜찮은가를 판단하는
// 1. 반환값의 타입이 호환되는가
// 2. 매개변수의 타입이 호환되는가

// 기준 1. 반환값이 호환되는가
type A = () => number;
type B = () => 10;

let a: A = () => 10; // number
let b: B = () => 10; //number 리터럴

a = b; // 업케스팅
// b = a; // 다운케스팅



// 기준 2. 매개변수가 호환되는가
// 2-1. 매개변수의 개수가 같을 떄
type C = (value: number) => void;
type D = (value: 10) => void;

let c: C = (value) => { };
let d: D = (value) => { };

// c = d; // -> c의 다운케스팅 불가, 아래 anumalFunc = dogFunc; 상황 동일
d = c;

type Animal = { // 슈퍼타입이라 볼 수 있음
    name: string;
}
type Dog = {
    name: string;
    color: string;
}
let anumalFunc = (animal: Animal) => {
    console.log(animal.name)
}
let dogFunc = (dog: Dog) => {
    console.log(dog.name)
    console.log(dog.color)
}
// anumalFunc = dogFunc;
// 안되는 이유 testFunc 참고

let testFunc = (anumal: Animal) => {
    // anumalFunc = dogFunc; 가 가능하다면
    // 현재 이 펑션에서 Animal 타입도 가능하다는 전재가 되는데
    console.log(anumal.name)
    // console.log(anumal.color)
    // Dog 타입을 넣을 경우 color 사용도 가능해야한다.
    // 하지만 Animal 타입에는 실제 color이 없기때문에 문제가 날 수 있음
    // 때문에 매개변수(dogFunc) 기준 업케이스팅이 불가함
}

dogFunc = anumalFunc;
let testFunc2 = (dog: Dog) => {
    console.log(dog.name)
    console.log(dog.color)
}



// 2-2. 매개변수의 개수가 다를 때
type Func1 = (a: number, b: number) => void;
type Func2 = (a: number) => void;

let func1: Func1 = (a, b) => { };
let func2: Func2 = (a) => { };

func1 = func2;
// func2 = func1; --> func2sms 1개, func1sms 1개
