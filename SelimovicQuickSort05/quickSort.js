import {Sort} from "./sort.js";

class SortImpl extends Sort {
    sort() {
        let array = this.data;
        let t1 = new Date();

        let sorted=this.quickSort(array)

        let t2 = new Date();
        let t = t2.getTime() - t1.getTime();
        console.log("Vrijeme:", t / 1000.0);
        
        return sorted;

      
       
        
    }

quickSort(array){
    if(array.length<=1) return array;

    let pivot=array[array.length-1]
    let left=[]
    let right=[]

    for (let i=0; i<array.length-1;i++){
        if(array[i]<pivot){
            left.push(array[i]);
        }else{
            right.push(array[i]);
        }
    }

    return [...this.quickSort(left), pivot, ...this.quickSort(right)];

}
    

}


export {SortImpl};
