function solution(arr, flag) {
    var answer = [];
    for(const [index, op] of flag.entries()){
        if(op){
            for(let i = 0; i<arr[index] * 2; i++){
                answer.push(arr[index]);
            }
        }else{
            for(let i = 0; i<arr[index]; i++){
                answer.pop();
            }
        }
    }
    return answer;
}