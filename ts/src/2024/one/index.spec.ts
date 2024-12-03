import { expect } from 'chai'
import { describe } from 'mocha'
import { run } from '.'

describe('one', () => {
    it('finds difference', () => {
        const expected = 11;

        const actual = run();

        expect(actual).to.equal(expected)
    })
})
