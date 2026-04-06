// 서로소 유니언 타입 (태그를 붙여서 완벽히 분리할 수 있는 타입이어서 taged type이라고도 함)
// 교집합이 없는 타입들로만 만든 유니온 타입을 말 함
// ex) string | number--> 두 타입은 어떠한 교집합이 없음,
// 수학에서 어떠한 교집합이 없는 관계를 서로소 집합이라함
// 때문에 위와 같은 타입을 서로소 유니온 타입이라함

type Admin = {
    tag: "ADMIN"; // 스트링 리터럴 타입으로 선언했음
    name: string;
    kikCount: number;
};
type Member = {
    tag: "MEMBER";
    name: string;
    point: number;
};
type Guest = {
    tag: "GUEST";
    name: string;
    visitCount: number;
};

type User = Admin | Member | Guest;


// Admin -> {name}님 지금까지 {kikCount}명 강퇴했습니다.
// Member -> {name}님 현재까지 {point}점을 모았습니다.
// Guest -> {name}님 총 {visitCount}번 오셨습니다.
function login(user: User) {
    ////// 3.
    // tag 의 프로퍼티때문에 교집합이 이루어 지지 않음
    switch (user.tag) {
        case "ADMIN":
            console.log(`${user.name}님 현재까지 ${user.kikCount}명 강퇴했습니다.`);
            break;
        case "MEMBER":
            console.log(`${user.name}님 현재까지 ${user.point}모았습니다.`);
            break;
        case "GUEST":
            console.log(`${user.name}님 현재까지 ${user.visitCount}번 방문하셨습니다.`);
            break;
    }

    ////// 2.
    // 1번 방법보다는 직관적이지만 if 문으로 각 타입을 확인하는 방법보다는 switch문이 더 직관적임 
    // if (user.tag === "ADMIN") {
    //     console.log(`${user.name}님 현재까지 ${user.kikCount}명 강퇴했습니다.`);
    // } else if (user.tag === "MEMBER") {
    //     console.log(`${user.name}님 현재까지 ${user.point}모았습니다.`);
    // } else {
    //     console.log(`${user.name}님 현재까지 ${user.visitCount}번 방문하셨습니다.`);
    // }

    ////// 1. 
    // 실행 가능하지만 각각 타입을 직관적으로 확인하기 어려움
    // if ('kikCount' in user) {
    //     console.log(`${user.name}님 현재까지 ${user.kikCount}명 강퇴했습니다.`);
    // } else if ('point' in user) {
    //     console.log(`${user.name}님 현재까지 ${user.point}모았습니다.`);
    // } else {
    //     console.log(`${user.name}님 현재까지 ${user.visitCount}번 방문하셨습니다.`);
    // }
}



// 복습 겸 다른 사례
// 비동기 작업의 결과를 처리하는 객체를 만든다는 상황
type LoadingTask = {
    state: "loading";
}
type FailedTask = {
    state: "failed";
    error: {
        message: string;
    };
}
type SuccessTask = {
    state: "success";
    response: {
        data: string;
    };
}
// type AsuncTask = {
//     state: "loading" | "success" | "failed";
//     error?: {
//         message: string;
//     };
//     response?: {
//         data: string;
//     };
// }
type AsuncTask = LoadingTask | FailedTask | SuccessTask;

function process(task: AsuncTask) {
    switch (task.state) {
        case "loading":
            console.log("로딩중");
            break;
        case "failed":
            console.log(`에러발생 : ${task.error.message}`);
            break;
        case "success":
            console.log(`성공 : ${task.response.data}`);
            break;
    }
}


const loading: AsuncTask = {
    state: "loading",
}
const failed: AsuncTask = {
    state: "failed",
    error: {
        message: "연결 실패",
    }
}
const success: AsuncTask = {
    state: "success",
    response: {
        data: "data",
    }
}