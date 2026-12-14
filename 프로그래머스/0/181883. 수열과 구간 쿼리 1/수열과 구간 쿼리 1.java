class Solution {
    public int[] solution(int[] arr, int[][] queries) {
        int[] answer = arr;
        for(int i = 0; i<queries.length; i++){
            for(int j = queries[i][0]; j<=queries[i][1]; j++){
                for(int k = 0; k<answer.length; k++){
                    if(k == j){
                        answer[k]++;
                    }
                }
            }
        }
        return answer;
    }
}