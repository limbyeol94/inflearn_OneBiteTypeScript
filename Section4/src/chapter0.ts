// 함수타입 정의
//  함수를 설명하는 가장 좋은 방법
// 어떤 매개변수를 받고 어떤 결과값을 반환하는지 이야기
// 어떤 [타입의] 매개변수를 받고, 어떤 [타입의] 결과값을 반환하는 지 이야기
function func(a: number, b: number) {
    // 반환타입을 정의하지 않아도 추론 가능
    // function func(a: number, b: number): number {
    return a + b;
}


// 화살표 함수의 타입입을 정의하는 방법
// 반환타입을 정의하지 않아도 추론 가능
const add = (a: number, b: number): number => a + b;
// const add = (a: number, b: number): number => a + b;



// 함수의 매개변수
function introduce(name = '임별', age: number, tall?: number) {
    // function introduce( tall?: number, name = '임별') { => 선택매개변수보다 필수 매개변수가 뒤에 올 수 없다
    // function introduce(name : number = '임별') { => 기본값의 타입이 달라 문제가 나타남
    console.log(`name: ${name}`);
    if (typeof tall === 'number') {
        console.log(`tall: ${tall + 10}`);
    }
}


introduce('임별', 20, 180);
introduce('임별', 20);


function getSum(...rest: [number, number, number]) {
    // 가변적인 길이의 인수들을 전달하면 인수들을 묶어서 저장할 수 있는 문법 ...rest
    let sum = 0;
    rest.forEach((it) => sum += it)
    return sum;

}

getSum(1, 2, 3)
// getSum(1, 2, 3, 5, 6) // ==> 변수가 3개의 넘버로 지정해뒀기 때문에 오류