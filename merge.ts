export default function merge(
    collection_1: number[],  // Already sorted
    collection_2: number[],  // Already reverse sorted
    collection_3: number[]   // Already sorted
): number[] {

    const result: number[] = [];

    let i = 0;
    let j = collection_2.length - 1;
    let k = 0;

    while(i < collection_1.length || j >= 0 || k < collection_3.length) {
        // ที่แรกใช้ Operator || แต่มันไม่รองรับกรณี 0 จาก test case ที่ 4 เลยเปลี่ยนเป็น ?? เพื่อให้รองรับค่าแค่ undefined หรือ null
        const num1 = collection_1[i] ?? Infinity; 
        const num2 = collection_2[j] ?? Infinity;
        const num3 = collection_3[k] ?? Infinity;

        if(num1 <= num2 && num1 <= num3) {
            result.push(num1);
            i++;
        }else if(num2 <= num1 && num2 <= num3) {
            result.push(num2);
            j--;
        }else {
            result.push(num3);
            k++;
        }
    }

    return result
}