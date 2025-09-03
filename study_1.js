document.getElementById("number_btn").addEventListener("click", function () { // ID가 number_btn인 요소에 클릭이벤트 부여
  let numInput = document.getElementById("number").value;
  // 클릭했을 때 number의 값을 가져옴
  if(numInput == ""){ // 빈칸 필터
    alert("숫자를 입력하세요.");
    return;
  }

  let num = Number(numInput); // 숫자로 변환
  
  if(num > 0){
    alert(`${num}은 양수입니다.`);
  }else if(num < 0){
    alert(`${num}은 음수입니다.`);
  }else if(num === 0){
    alert("0 입니다.");
  }
});