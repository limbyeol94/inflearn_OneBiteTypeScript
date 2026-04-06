// Unknown 타입
function unknownExam() {
    let a: unknown = 1;
    let b: unknown = "hello";
    let c: unknown = true;
    let d: unknown = null;
    let e: unknown = undefined;

    let nuknownVar: unknown;
    // let num: number = nuknownVar;
    // let str: string = nuknownVar;
    // let bool: boolean = nuknownVar;
}

// never 타입 --> 공집합
function neverExam() {
    function necerFunc(): never {
        while (true) { }
    }
    let num: number = necerFunc();
    let str: string = necerFunc();
    let bool: boolean = necerFunc();

    // let never1 : never = 10;
    // let never2 : never = "string";
    // let never3 : never = true;
}

// void 타입
function voidExam() {
    function voidFunc(): void {
        console.log("hi");
        return undefined;
    }
    let voidVar: void = undefined;
}

// any 타입
function anyExam() {
    let nuknownVar: unknown;
    let anyVar: any;
    let undefinedVar: any = undefined;
    let neverVar: never;

    anyVar = nuknownVar;
    undefinedVar = anyVar;
    // neverVar = anyVar;

}
