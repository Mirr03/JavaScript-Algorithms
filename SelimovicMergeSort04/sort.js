class Sort{
    data;
    constructor(niz){
        this.data=niz;
    }
    static getNiz(size){
        let data;
        if (size<0){
            
            data=[10,1,9,2,8,3,7,4,6,5];
            return data;
        }
        data=new Array();
        for(let i=0;i<size;i=i+1){
            data[i]=Math.floor(Math.random()*1000)+1;
        }
        return data
    }

    sort(){
        
        return this.data;
    }
   
}

export {Sort}
