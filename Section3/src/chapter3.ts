// 기본타입간의 호환성

let num1: number = 10;
let num2: 10 = 10;
num1 = num2;


// 객체타입간의 호환성
// --> 어떤 객체타입을 다른 객체타입으로 취급해도 괜찮은가?
// 구조적 타입 시스템
type Animal = {
    name: string;
    color: string;
}
// name, color 타입만 가지고 있으면 Animal 타입으로 볼 수 있다
type Dog = {
    name: string;
    color: string;
    bread: string; // 추가프로퍼티 타입
}

let animal: Animal = {
    name: '기린',
    color: 'yellow'
}
let dog: Dog = {
    name: '돌돌이',
    color: 'brown',
    bread: '진돗'
}

animal = dog; // 업케스팅의 형태
// dog = animal; -->  dog type 은 sub type / animal type이 슈퍼타입으로 볼 수 있다


type Book = {
    name: string;
    price: number;
}
type ProgrammingBook = {
    name: string;
    price: number;
    skill: string;
}

let book: Book;
let programmingBook: ProgrammingBook = {
    name: '한 입 크기로 잘라먹는 리액트',
    price: 33000,
    skill: 'reactjs'
}
book = programmingBook;
// programmingBook = book;  --> 다운케스팅


// 초과 프로퍼티 검사
let book2: Book = {
    name: '한 입 크기로 잘라먹는 리액트',
    price: 33000,
    // skill: 'reactjs'
}

let book3: Book = programmingBook;
function func(bool: Book) { }

func({
    name: '한 입 크기로 잘라먹는 리액트',
    price: 33000,
    // skill: 'reactjs'
})
func(programmingBook);
