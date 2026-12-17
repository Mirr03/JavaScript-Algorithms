class Sort{
    data;
    constructor(niz){
        this.data=niz;
    }
    static getNiz(size){
        let data;
        if (size<0){
            // vraćam fiksni niz - za potrebe testiranja 
            // uvijek isti niz olakšava debug, jer se i greške konzistentno pojavljuju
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
        // metoda bi, prije vraćanja niza (this.data) isti trebala prvo sortitrati!!!
        return this.data;
    }
   
}

export {Sort}
