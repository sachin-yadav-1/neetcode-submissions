class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        let seenBox = new Map<number, Set<string>>();

        const getBoxId = (r: number, c: number): number => {
            const boxRow = Math.floor(r / 3);
            const boxCol = Math.floor(c / 3);
            return 3 * boxRow + boxCol;
        };

        // Walk the rows
        for (let r = 0; r < board.length; r++) {
            const seenRow = new Set<string>();
            const row = board[r];
            for (let c = 0; c < row.length; c++) {
                const el = board[r][c];
                if (el === ".") continue;

                // get box id
                const boxID = getBoxId(r, c);

                // check if seen in row
                const seenInRow = seenRow.has(el);
                if (seenInRow) return false;
                else seenRow.add(el);

                // check if seen in box
                const hasBox = seenBox.has(boxID);
                const boxEls = seenBox.get(boxID) || new Set();
                if (hasBox) {
                    if (boxEls.has(el)) return false;
                    boxEls.add(el);
                } else {
                    boxEls.add(el);
                    seenBox.set(boxID, boxEls);
                }
            }
        }

        // seenBox = new Map<number, Set<string>>();
        // Walk the cols
        for (let c = 0; c < board[0].length; c++) {
            const seenCol = new Set<string>();
            for (let r = 0; r < board[0].length; r++) {
                const el = board[r][c];
                if (el === ".") continue;

                const boxID = getBoxId(r, c);

                const seenInCol = seenCol.has(el);
                if (seenInCol) return false;
                else seenCol.add(el)

                // const hasBox = seenBox.has(boxID);
                // const boxEls = seenBox.get(boxID) || new Set();
                // if (hasBox) {
                //     if (boxEls.has(el)) return false;
                //     boxEls.add(el);
                // } else {
                //     boxEls.add(el);
                //     seenBox.set(boxID, boxEls);
                // }
            }
        }

        return true;
    }
}
