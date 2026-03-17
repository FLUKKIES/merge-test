import merge from "./merge";

describe("merge test", () => {
    it('1', () => {
        const col1 = [1, 4, 7];
        const col2 = [9, 5, 2];
        const col3 = [3, 6, 8];
        const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9];

        expect(merge(col1, col2, col3)).toEqual(expected);
    });

    it('2', () => {
        const col1 = [10, 20];
        const col2 = [30];
        const col3 = [5, 15, 25];
        const expected = [5, 10, 15, 20, 25, 30];

        expect(merge(col1, col2, col3)).toEqual(expected);
    });

    it('3', () => {
        const col1: number[] = [];
        const col2 = [5, 3, 1];
        const col3 = [2, 4];
        const expected = [1, 2, 3, 4, 5];

        expect(merge(col1, col2, col3)).toEqual(expected);
    });

    it('4', () => {
        const col1 = [-5, 0, 5];
        const col2 = [10, 2, -10];
        const col3 = [-3, 1];
        const expected = [-10, -5, -3, 0, 1, 2, 5, 10];

        expect(merge(col1, col2, col3)).toEqual(expected);
    });

    it('5', () => {
        const col1 = [1, 5, 5];
        const col2 = [5, 2, 1];
        const col3 = [1, 2, 5];
        const expected = [1, 1, 1, 2, 2, 5, 5, 5, 5];

        expect(merge(col1, col2, col3)).toEqual(expected);
    });

       it('6', () => {
        const col1: number[] = [];
        const col2: number[] = [];
        const col3: number[] = [];
        const expected: number[] = [];

        expect(merge(col1, col2, col3)).toEqual(expected);
    });
})