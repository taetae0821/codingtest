function solution(binomial) {
    let temp = binomial.split(" ");
    var answer = 0;
    temp[0] = Number(temp[0]);
    temp[2] = Number(temp[2]);
    switch(temp[1]){
        case "+" : answer = temp[0] + temp[2];
            break;
        case "-" : answer = temp[0] - temp[2];
            break;
        case "*" : answer = temp[0] * temp[2];
            break;
        case "/" : answer = temp[0] / temp[2];
            break;
    }
    return answer;
}