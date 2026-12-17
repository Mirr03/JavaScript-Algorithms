import {Sort} from "./sort.js";

class SortImpl extends Sort{
    sort(){
        
        let t1=new Date();

        let n=this.data.length;  

        for(let i=0;i<n-1;i=i+1){
            
            for (let x=0;x<=n-2-i;x=x+1){
                let y=x+1
                if (this.data[x]>this.data[y]){
                    let v=this.data[x];
                    this.data[x]=this.data[y]
                    this.data[y]=v;
                    
                }
            }
            
        }
        let t2=new Date();
        let t=t2.getTime()-t1.getTime()
        console.log("Vrijeme:",t/1000.0)
        return this.data;
    }
       
    
         

}export {SortImpl}