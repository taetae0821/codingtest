function solution(arr) {
    var answer = [...arr];
    while(true){
        if(!isPowerOfTwo(answer.length)){
            answer.push(0);
        }else{
            return answer;
        }
    }
}
function isPowerOfTwo(n) {
  return Number.isInteger(n) && n > 0 && (n & (n - 1)) === 0;
}