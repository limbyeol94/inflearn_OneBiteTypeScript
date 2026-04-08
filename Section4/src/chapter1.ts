// 함수타입 표현식과 호출 시그니처

// 함수타입 표현식
type Operation = (a: number, b: number) => number;
// 함수의 별칭 = (매개변수의 타입) => 반환값 타입
const add1: Operation = (a, b) => a + b;
const add2: (a: number, b: number) => number = (a, b) => a + b;
// add1, add2 는 같은 함수이다
const sub: Operation = (a, b) => a + b;
const multiply: Operation = (a, b) => a + b;
const divide: Operation = (a, b) => a + b;



// 호출시그니처 (콜시그니처)

type Operation2 = {
    (a: number, b: number): number;
}
// 함수의 별칭 = (매개변수의 타입) => 반환값 타입
const add3: Operation2 = (a, b) => a + b;
const sub2: Operation2 = (a, b) => a + b;
const multiply2: Operation2 = (a, b) => a + b;
const divide3: Operation2 = (a, b) => a + b;
6 