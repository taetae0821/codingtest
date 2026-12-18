function solution(myString, pat) {
    var answer = 0;
    let temp = ""
    for(let a of myString){
        if(a === "A"){
            temp += "B";
        }else{
            temp += "A";
        }
    }
    if(temp.includes(pat)) answer++;
    return answer;
}