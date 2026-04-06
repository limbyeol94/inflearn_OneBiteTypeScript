// 타입좁히기
// 조건문 등을 이용해 넓은타입에서 좁은타입으로 타입을 상황에 따라 좁히는 방법을 이야기 함



type Person = {
    name: string;
    age: number;
}

// value => number : toFixed
// value => string : toUpperCase
// value => Date : getTime
function func(value: number | string | Date | null | Person) {
    value;
    // value.toFixed(); 
    // value.toUpperCase();
    // ㄴ>> 아직 타입이 두 개로 추론되기 때문에 진행할 수 없다
    if (typeof value === 'number') {
        console.log(value.toFixed());
    } else if (typeof value === 'string') {
        console.log(value.toUpperCase());
    } else if (value instanceof Date) {
        // Date는 js 내장 class 
        // value라는 값이 Date 타입이냐
        console.log(value.getTime());
        // else if(typeof value === 'Object'){
    } else if (value && 'age' in value) {
        // in 연산자 뒤에는 null이 들어올 수 없다
        console.log(`${value.name}은 ${value.age}살 입니다.`);

        // Person은 형식만 참조하지만 여기서는 값으로 사용되고 있음
        // else if (value instanceof Person){
        // instanceof는 우측에 타입이 오면 안 됨

    }
}