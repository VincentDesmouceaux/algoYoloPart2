const test = require('node:test');
const assert = require('node:assert/strict');
const factorial=require('../factorial');
const palindrome=require('../palindrome');
const reverse=require('../reverse-string');
test('factorial',()=>{assert.equal(factorial(0),1);assert.equal(factorial(5),120)});
test('palindrome',()=>{assert.equal(palindrome('Aromate et Amora'),true);assert.equal(palindrome('abc'),false)});
test('reverse',()=>{assert.equal(reverse('abc'),'cba');assert.equal(reverse(''),'')});
