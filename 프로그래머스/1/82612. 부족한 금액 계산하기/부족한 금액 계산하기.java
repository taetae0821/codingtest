class Solution {
    public long solution(int price, int money, int count) {
        long n = 0;
            for(int i = 0; i<=count; i++){
                n +=price * i;
            }
        long result = money - n;
        
        if(result < 0){
            return result = Math.abs(result);
        }else if(result >= 0){
            return 0;
        }

        return result;
    }
}