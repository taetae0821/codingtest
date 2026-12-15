function solution(myString, pat) {
    let index = myString.lastIndexOf(pat);
    console.log(index);
    var answer = myString.slice(0,index + pat.length);
    return answer;
}