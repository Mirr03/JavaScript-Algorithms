import {Sort} from "./sort.js";

class SortImpl extends Sort {
    sort() {
        let array=this.data;
        let t1=new Date();

        let n = this.data.length;
       
        for(let i=0;i<n-2;i++){
            let idxmin=i

            for(let j=i+1;j<n;j++){
                if(this.data[j]<this.data[idxmin]){
                    idxmin=j

                }
            }

            let temp=this.data[i]
            this.data[i]=this.data[idxmin]
            this.data[idxmin]=temp


        }

        

        let t2=new Date();
        let t=t2.getTime()-t1.getTime()
        console.log("Vrijeme:",t/1000.0)
        return this.data;
    }
}

export {SortImpl}
