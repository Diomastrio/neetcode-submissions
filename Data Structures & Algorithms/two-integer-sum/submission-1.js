class Solution {
    twoSum(nums, target) {
        const hol = new Map()
        for(let i = 0; i < nums.length; i++){
            const comp = target - nums[i]
            if(hol.has(comp)){
                return[hol.get(comp), i]
            }
            hol.set(nums[i],i )
        }
        return []
    }
}
