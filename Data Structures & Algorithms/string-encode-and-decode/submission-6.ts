class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        const sizes = strs.map(s => s.length).join(',')
	    return `${sizes}#${strs.join('')}`
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const res = []
        
        const sepIdx = str.indexOf('#')
        if (sepIdx === 0) return []

        const sizes = str.slice(0, sepIdx).split(',')
        const ogStr = str.slice(sepIdx + 1)
        
        let start = 0
        
        for(let size of sizes) {
            const len = Number(size)
            const end = start + len
            res.push(ogStr.slice(start, end))
            start = end
        }
        
        return res
    }
}
