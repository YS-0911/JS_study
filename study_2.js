document.getElementById("score_btn").addEventListener("click", function () {
  let scoreInput = document.getElementById("score").value;

  if(scoreInput == ""){ // 빈칸 필터
    alert("숫자를 입력하세요.");
    return;
  }

  let score = Number(scoreInput); // 숫자로 변환
  
  if(score > 100 || score < 0){ // 입력 범위 지정
    alert("0~100점 사이 숫자를 입력해주세요.");
  }else if(score >= 90){
    alert(`${score}점은 A입니다.`);
  }else if(score >= 80){
    alert(`${score}점은 B입니다.`);
  }else if(score >= 70){
    alert(`${score}점은 C입니다.`);
  }else if(score >= 60){
    alert(`${score}점은 D입니다.`);
  }else{
    alert(`${score}점은 F입니다.`);
  }
});