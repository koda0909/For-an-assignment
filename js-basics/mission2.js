5번 문제 — 요금 규칙을 함수로 나누기

// 1. 호이스팅 확인
console.log("호이스팅 확인:", getBaseFee(17) + "원");

// 2. 함수 선언문
function getBaseFee(age) {
  if (Number.isNaN(age)) {
    return null;
  } else if (age < 20) {
    return 40000;
  } else {
    return 60000;
  }
}

// 3. 함수 표현식
const getWeekendFee = function (day) {
  switch (day) {
    case "토":
    case "일":
      return 5000;
    default:
      return 0;
  }
};

// 4. 화살표 함수
const applyDiscount = (fee, isMember, hasCoupon = false) => {
  if (!isMember) {
    return fee;
  }

  fee = Math.round(fee * 0.9);

  if (hasCoupon) {
    fee -= 5000;
  }

  return fee;
};

// 5. 최종 계산 함수
function calcFee(ageText, day, isMember, hasCoupon) {
  const age = Number(ageText);
  const baseFee = getBaseFee(age);

  if (baseFee === null) {
    return null;
  }

  const weekendFee = getWeekendFee(day);
  const totalFee = baseFee + weekendFee;

  return applyDiscount(totalFee, isMember, hasCoupon);
}

// 6. 결과 출력
console.log("이수영:", calcFee("17", "토", true, true) + "원");

console.log("김칸트:", calcFee("30", "화", true) + "원");

console.log(
  "정우주:",
  calcFee("abc", "월", false, false) ?? "나이를 확인해 주세요",
);

6번 문제 — 객체 배열과 콜백으로 명단 처리하기

const members = [
    { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true}
    { name: "김칸트", ageText: "30", day: "화", isMember: true, hasCoupon: false}
    { name: "박건강", ageText: "70", day: "일", isMember: false, hasCoupon: true}
    { name: "최하늘", ageText: "45", day: "수", isMember: false, hasCoupon: false}
]