// 타입 단언
type Person = {
    name: string;
    age: number;
}

let person = {} as Person; // 변수 초기화 일 떄 타입 단언하여 선언해줌
person.name = "임별";
person.age = 20;

type Dog = {
    name: string;
    color: string;
}
let dog = {
    name: "돌돌이",
    color: "brown",
    bread: "진도",
} as Dog;


// 타입단언의 규칙
// 값 as 단언 <-- 단언식
// A as B
// A가 B의 슈퍼타입이거나
// A가 B의 서브타입이어야 함
let num1 = 10 as number;
let num2 = 10 as unknown;


// number 타입은 string 타입으로 변환하는 것은 불가함
// let num3 = 10 as string;
// 다중단언을 하면 단언이 안 되는 타입으로도 할 수는 있지만 좋은 방법은 아님
let num3 = 10 as unknown as string;



// const 단언
let num4 = 10 as const; // const를 선언한 것과 동일한 효과
let cat = {
    name: "야옹이",
    color: "yellow",
} as const;

// 모든 프로퍼티를 const로 단언됨
// cat.nmme = '야옹이2';

// non null 단언

type Post = {
    title: string;
    author?: string;
};
let post: Post = {
    title: "타이틀",
    author: "임별"
};

// const len:number = post.author?.length; // 옵셔널 체이닝 '?' 사용함, const 는 null를 받지 못하므로 오류
const len: number = post.author!.length; // 단언 연산자 '!' 사용, 값이 반드시 있을것이라고 알려줌 실제 없는 경우 문제