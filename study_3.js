document.getElementById("skill_btn").addEventListener("click", function () {
  let skills = document.querySelectorAll("input[type='checkbox']:checked"); // 체크박스 중에서 체크 된 요소를 모두 가져옴
  let selected = Array.from(skills).map((checkbox) => checkbox.value); // 가져온 요소들의 값들을 배열로 저장

  if(selected.length > 0){ // 선택된게 있을 시
    if(selected.includes("javascript") && selected.includes("react")){
      alert("합격입니다.");
    }else if(selected.includes("javascript") || selected.includes("react")){
      alert("예비입니다.");
    }else{
      alert("불합격 입니다.");
    }
  }else{ // 미선택 했을 시
    alert("skill 미보유는 불합격 입니다.");
  }
});