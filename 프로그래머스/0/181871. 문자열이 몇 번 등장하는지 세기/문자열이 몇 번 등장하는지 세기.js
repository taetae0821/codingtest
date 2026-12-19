function solution(myString, pat) {
    var answer = 0;

    for(let i = 0; i <= myString.length - pat.length; i++){
        let temp = myString.slice(i, i + pat.length);

        if(temp === pat){
            answer++;
        }
    }

    return answer;
}