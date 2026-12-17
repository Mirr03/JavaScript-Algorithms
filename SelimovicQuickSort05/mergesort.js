import {Sort} from "./sort.js";


class SortImpl extends Sort {
    sort() {
        let array = this.data;
        let t1 = new Date();

        this.data = this.mergeSort(array);

        let t2 = new Date();
        let t = t2.getTime() - t1.getTime();
        console.log("Vrijeme:", t / 1000.0);
        return this.data;
    }

    mergeSort(arr) {
        if (arr.length <= 1) {
            return arr;
        }

        let mid = Math.floor(arr.length / 2);
        let left = arr.slice(0, mid);
        let right = arr.slice(mid);

        return this.merge(this.mergeSort(left), this.mergeSort(right));
    }

    merge(left, right) {
        let result = [];
        let i = 0;
        let j = 0;

        while (i < left.length && j < right.length) {
            if (left[i] < right[j]) {
                result.push(left[i]);
                i++;
            } else {
                result.push(right[j]);
                j++;
            }
        }

        while (i < left.length) {
            result.push(left[i]);
            i++;
        }

        while (j < right.length) {
            result.push(right[j]);
            j++;
        }

        return result;
    }
}

export {SortImpl}
