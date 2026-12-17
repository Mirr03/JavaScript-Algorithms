import {Sort} from "./sort.js";

class Bubble extends Sort {
    sort() {
        let array = this.data;
        let t1 = new Date();

        let n = this.data.length;

        for (let x = 1; x < n; x = x + 1) {
            let v = this.data[x];
            let y = x - 1;

            while (y >= 0 && this.data[y] > v) {
                this.data[y + 1] = this.data[y];
                y = y - 1;
            }

            this.data[y + 1] = v;
        }

        let t2 = new Date();
        let t = t2.getTime() - t1.getTime();
        console.log("Vrijeme:", t / 1000.0);
        return this.data;
    }
}

export {Bubble}
